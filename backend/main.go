package main

import (
	"crypto/rand"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

type AppServer struct {
	db      *sql.DB
	doc     *ParsedDoc
	mdPath  string
	pdfPath string
	mdMu    sync.Mutex
}

type StatsSummary struct {
	TotalTasks          int `json:"total_tasks"`
	CompletedTasks      int `json:"completed_tasks"`
	OralTotal           int `json:"oral_total"`
	OralCompleted       int `json:"oral_completed"`
	ConceptsTotal       int `json:"concepts_total"`
	ConceptsDominated   int `json:"concepts_dominated"`
	ConceptsReview      int `json:"concepts_review"`
	ChangesTotal        int `json:"changes_total"`
	ChangesMastered     int `json:"changes_mastered"`
	StudyPathTotal      int `json:"study_path_total"`
	StudyPathDominated  int `json:"study_path_dominated"`
	StudyPathInProgress int `json:"study_path_in_progress"`
}

func getenv(k, def string) string {
	if v := strings.TrimSpace(os.Getenv(k)); v != "" {
		return v
	}
	return def
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func writeJSON(w http.ResponseWriter, status int, payload interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func (s *AppServer) syncMarkdownCheckboxes() {
	s.mdMu.Lock()
	defer s.mdMu.Unlock()

	tasks, err := ListTasks(s.db)
	if err != nil {
		log.Printf("Aviso: no se pudieron leer tareas para sincronizar MD: %v", err)
		return
	}
	m := make(map[string]bool, len(tasks))
	for _, t := range tasks {
		if !t.IsCustom {
			m[t.ID] = t.Completed
		}
	}
	if err := SyncCheckboxToMarkdown(s.mdPath, m); err != nil {
		log.Printf("Aviso: no se pudo actualizar %s: %v", s.mdPath, err)
	}
}

func (s *AppServer) handleHealth(w http.ResponseWriter, r *http.Request) {
	if err := s.db.Ping(); err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]interface{}{"ok": false, "error": err.Error()})
		return
	}
	writeJSON(w, http.StatusOK, map[string]interface{}{"ok": true, "db": "postgresql"})
}

func (s *AppServer) handleGetState(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}

	tasks, err := ListTasks(s.db)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	concepts, err := ListConcepts(s.db)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	changes, err := ListChanges(s.db)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	studyPath, err := ListStudyPath(s.db)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}

	stats := StatsSummary{
		TotalTasks:     len(tasks),
		ConceptsTotal:  len(concepts),
		ChangesTotal:   len(changes),
		StudyPathTotal: len(studyPath),
	}
	for _, t := range tasks {
		if t.Completed {
			stats.CompletedTasks++
		}
		if t.IsOral {
			stats.OralTotal++
			if t.Completed {
				stats.OralCompleted++
			}
		}
	}
	for _, c := range concepts {
		if c.Status == "dominado" {
			stats.ConceptsDominated++
		} else if c.Status == "repasar" {
			stats.ConceptsReview++
		}
	}
	for _, ch := range changes {
		if ch.Mastered {
			stats.ChangesMastered++
		}
	}
	for _, l := range studyPath {
		if l.Status == "dominado" {
			stats.StudyPathDominated++
		} else if l.Status == "en_curso" {
			stats.StudyPathInProgress++
		}
	}

	writeJSON(w, http.StatusOK, map[string]interface{}{
		"title":          s.doc.Title,
		"alert_title":    s.doc.AlertTitle,
		"alert_intro":    s.doc.AlertIntro,
		"alert_points":   s.doc.AlertPoints,
		"diagnosis":      s.doc.Diagnosis,
		"objectives":     s.doc.Objectives,
		"activities":     s.doc.Activities,
		"tech_decisions": s.doc.TechDecisions,
		"changes":        changes,
		"concepts":       concepts,
		"study_path":     studyPath,
		"tasks":          tasks,
		"stats":          stats,
	})
}

func (s *AppServer) handleTasksCollection(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}
	var body struct {
		DayNum    int    `json:"day_num"`
		TitleMD   string `json:"title_md"`
		DetailsMD string `json:"details_md"`
		IsOral    bool   `json:"is_oral"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
		return
	}
	body.TitleMD = strings.TrimSpace(body.TitleMD)
	if body.TitleMD == "" {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "el título de la tarea es obligatorio"})
		return
	}
	if body.DayNum < 1 || body.DayNum > 11 {
		body.DayNum = 10
	}

	var dayTitle string
	_ = s.db.QueryRow(`SELECT day_title FROM checklist_tasks WHERE day_num = $1 LIMIT 1`, body.DayNum).Scan(&dayTitle)
	if dayTitle == "" {
		if body.DayNum == 11 {
			dayTitle = "Día Extra — Tareas Propias de Pre-Sustentación"
		} else {
			dayTitle = fmt.Sprintf("Día %d", body.DayNum)
		}
	}

	var maxPos int
	_ = s.db.QueryRow(`SELECT COALESCE(MAX(position), 0) FROM checklist_tasks WHERE day_num = $1`, body.DayNum).Scan(&maxPos)

	id := fmt.Sprintf("custom-%s", randomHex(6))
	_, err := s.db.Exec(`
		INSERT INTO checklist_tasks (id, day_num, day_title, position, is_subtask, is_oral, is_custom, title_md, details_md, completed)
		VALUES ($1, $2, $3, $4, FALSE, $5, TRUE, $6, $7, FALSE)
	`, id, body.DayNum, dayTitle, maxPos+1, body.IsOral, body.TitleMD, strings.TrimSpace(body.DetailsMD))
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	writeJSON(w, http.StatusCreated, map[string]interface{}{"ok": true, "id": id})
}

func (s *AppServer) handleTaskItem(w http.ResponseWriter, r *http.Request) {
	id := strings.TrimPrefix(r.URL.Path, "/api/tasks/")
	if id == "" {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id requerido"})
		return
	}

	switch r.Method {
	case http.MethodPatch:
		var body struct {
			Completed *bool   `json:"completed"`
			Notes     *string `json:"notes"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
			return
		}
		if body.Completed != nil {
			var ca interface{}
			if *body.Completed {
				now := time.Now()
				ca = now
			}
			res, err := s.db.Exec(`
				UPDATE checklist_tasks
				SET completed = $1, completed_at = $2, updated_at = NOW()
				WHERE id = $3
			`, *body.Completed, ca, id)
			if err != nil {
				writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
				return
			}
			if n, _ := res.RowsAffected(); n == 0 {
				writeJSON(w, http.StatusNotFound, map[string]string{"error": "tarea no encontrada"})
				return
			}
			go s.syncMarkdownCheckboxes()
		}
		if body.Notes != nil {
			res, err := s.db.Exec(`
				UPDATE checklist_tasks
				SET notes = $1, updated_at = NOW()
				WHERE id = $2
			`, *body.Notes, id)
			if err != nil {
				writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
				return
			}
			if n, _ := res.RowsAffected(); n == 0 {
				writeJSON(w, http.StatusNotFound, map[string]string{"error": "tarea no encontrada"})
				return
			}
		}
		writeJSON(w, http.StatusOK, map[string]bool{"ok": true})

	case http.MethodDelete:
		res, err := s.db.Exec(`DELETE FROM checklist_tasks WHERE id = $1 AND is_custom = TRUE`, id)
		if err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
		if n, _ := res.RowsAffected(); n == 0 {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "solo se pueden eliminar tareas personalizadas"})
			return
		}
		writeJSON(w, http.StatusOK, map[string]bool{"ok": true})

	default:
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
	}
}

func (s *AppServer) handleDayBatch(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}
	var body struct {
		DayNum    int  `json:"day_num"`
		Completed bool `json:"completed"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
		return
	}
	var ca interface{}
	if body.Completed {
		now := time.Now()
		ca = now
	}
	if _, err := s.db.Exec(`
		UPDATE checklist_tasks
		SET completed = $1, completed_at = $2, updated_at = NOW()
		WHERE day_num = $3
	`, body.Completed, ca, body.DayNum); err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
		return
	}
	go s.syncMarkdownCheckboxes()
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func (s *AppServer) handleConceptItem(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}
	idStr := strings.TrimPrefix(r.URL.Path, "/api/concepts/")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id inválido"})
		return
	}
	var body struct {
		Status *string `json:"status"`
		Notes  *string `json:"notes"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
		return
	}
	if body.Status != nil {
		st := *body.Status
		if st != "pendiente" && st != "repasar" && st != "dominado" {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "estado inválido"})
			return
		}
		if _, err := s.db.Exec(`UPDATE concept_progress SET status = $1, updated_at = NOW() WHERE id = $2`, st, id); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	if body.Notes != nil {
		if _, err := s.db.Exec(`UPDATE concept_progress SET notes = $1, updated_at = NOW() WHERE id = $2`, *body.Notes, id); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func (s *AppServer) handleChangeItem(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}
	idStr := strings.TrimPrefix(r.URL.Path, "/api/changes/")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id inválido"})
		return
	}
	var body struct {
		Mastered *bool   `json:"mastered"`
		Notes    *string `json:"notes"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
		return
	}
	if body.Mastered != nil {
		if _, err := s.db.Exec(`UPDATE change_progress SET mastered = $1, updated_at = NOW() WHERE id = $2`, *body.Mastered, id); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	if body.Notes != nil {
		if _, err := s.db.Exec(`UPDATE change_progress SET notes = $1, updated_at = NOW() WHERE id = $2`, *body.Notes, id); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func (s *AppServer) handleStudyPathItem(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "método no permitido"})
		return
	}
	idStr := strings.TrimPrefix(r.URL.Path, "/api/study-path/")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id inválido"})
		return
	}
	var body struct {
		Status        *string `json:"status"`
		Notes         *string `json:"notes"`
		CheckedTopics *[]int  `json:"checked_topics"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON inválido"})
		return
	}
	if body.Status != nil {
		st := *body.Status
		if st != "pendiente" && st != "en_curso" && st != "dominado" {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "estado inválido"})
			return
		}
		if _, err := s.db.Exec(`
			INSERT INTO study_path_progress (id, status, notes, updated_at)
			VALUES ($1, $2, '', NOW())
			ON CONFLICT (id) DO UPDATE SET status = EXCLUDED.status, updated_at = NOW()
		`, id, st); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	if body.Notes != nil {
		if _, err := s.db.Exec(`
			INSERT INTO study_path_progress (id, status, notes, updated_at)
			VALUES ($1, 'pendiente', $2, NOW())
			ON CONFLICT (id) DO UPDATE SET notes = EXCLUDED.notes, updated_at = NOW()
		`, id, *body.Notes); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	if body.CheckedTopics != nil {
		raw, _ := json.Marshal(*body.CheckedTopics)
		if _, err := s.db.Exec(`
			INSERT INTO study_path_progress (id, status, notes, checked_topics, updated_at)
			VALUES ($1, 'en_curso', '', $2::jsonb, NOW())
			ON CONFLICT (id) DO UPDATE SET checked_topics = EXCLUDED.checked_topics, updated_at = NOW()
		`, id, string(raw)); err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]string{"error": err.Error()})
			return
		}
	}
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func (s *AppServer) handleServePDF(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/pdf")
	w.Header().Set("Content-Disposition", `inline; filename="EISI_2026-05-30_14-31-33_pg1435.pdf"`)
	http.ServeFile(w, r, s.pdfPath)
}

func (s *AppServer) handleServeMD(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/markdown; charset=utf-8")
	http.ServeFile(w, r, s.mdPath)
}

func main() {
	dbHost := getenv("DB_HOST", "db")
	dbPort := getenv("DB_PORT", "5432")
	dbUser := getenv("DB_USER", "ava_ruta")
	dbPass := getenv("DB_PASSWORD", "ava_ruta_local_2026")
	dbName := getenv("DB_NAME", "ruta_sustentacion")
	port := getenv("PORT", "8090")
	mdPath := getenv("RUTA_MD_PATH", "/data/RUTA_SUSTENTACION_AVA.md")
	pdfPath := getenv("EISI_PDF_PATH", "/data/EISI_2026-05-30_14-31-33_pg1435.pdf")
	staticDir := getenv("STATIC_DIR", "./static")

	dsn := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		dbHost, dbPort, dbUser, dbPass, dbName)

	doc, err := ParseRutaMarkdown(mdPath)
	if err != nil {
		log.Fatalf("Error parseando %s: %v", mdPath, err)
	}
	log.Printf("Markdown cargado: %d OE, %d actividades, %d cambios, %d conceptos, %d tareas",
		len(doc.Objectives), len(doc.Activities), len(doc.Changes), len(doc.Concepts), len(doc.Tasks))

	db, err := OpenAndMigrateDB(dsn)
	if err != nil {
		log.Fatalf("Error iniciando base de datos: %v", err)
	}
	defer db.Close()

	if err := SeedParsedDoc(db, doc); err != nil {
		log.Fatalf("Error sincronizando datos iniciales en PostgreSQL: %v", err)
	}
	if err := SeedStudyPath(db); err != nil {
		log.Fatalf("Error inicializando ruta secuencial en PostgreSQL: %v", err)
	}

	srv := &AppServer{
		db:      db,
		doc:     doc,
		mdPath:  mdPath,
		pdfPath: pdfPath,
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", srv.handleHealth)
	mux.HandleFunc("/api/state", srv.handleGetState)
	mux.HandleFunc("/api/tasks", srv.handleTasksCollection)
	mux.HandleFunc("/api/tasks/", srv.handleTaskItem)
	mux.HandleFunc("/api/days/batch", srv.handleDayBatch)
	mux.HandleFunc("/api/concepts/", srv.handleConceptItem)
	mux.HandleFunc("/api/changes/", srv.handleChangeItem)
	mux.HandleFunc("/api/study-path/", srv.handleStudyPathItem)
	mux.HandleFunc("/files/eisi.pdf", srv.handleServePDF)
	mux.HandleFunc("/files/ruta.md", srv.handleServeMD)
	mux.Handle("/", http.FileServer(http.Dir(staticDir)))

	addr := ":" + port
	log.Printf("Servidor Ruta de Sustentación AVA escuchando en http://0.0.0.0%s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatalf("Error HTTP: %v", err)
	}
}
