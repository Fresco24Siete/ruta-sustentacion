package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"time"

	_ "github.com/lib/pq"
)

type TaskItem struct {
	ID          string     `json:"id"`
	DayNum      int        `json:"day_num"`
	DayTitle    string     `json:"day_title"`
	Position    int        `json:"position"`
	IsSubtask   bool       `json:"is_subtask"`
	IsOral      bool       `json:"is_oral"`
	IsCustom    bool       `json:"is_custom"`
	TitleMD     string     `json:"title_md"`
	DetailsMD   string     `json:"details_md"`
	Completed   bool       `json:"completed"`
	CompletedAt *time.Time `json:"completed_at"`
	Notes       string     `json:"notes"`
}

type ConceptItem struct {
	ID         int    `json:"id"`
	BlockCode  string `json:"block_code"`
	BlockTitle string `json:"block_title"`
	TitleMD    string `json:"title_md"`
	BodyMD     string `json:"body_md"`
	Status     string `json:"status"`
	Notes      string `json:"notes"`
}

type ChangeItem struct {
	ID        int    `json:"id"`
	TitleMD   string `json:"title_md"`
	PlanMD    string `json:"plan_md"`
	RealMD    string `json:"real_md"`
	DefenseMD string `json:"defense_md"`
	Mastered  bool   `json:"mastered"`
	Notes     string `json:"notes"`
}

func OpenAndMigrateDB(dsn string) (*sql.DB, error) {
	var db *sql.DB
	var err error

	for attempt := 1; attempt <= 25; attempt++ {
		db, err = sql.Open("postgres", dsn)
		if err == nil {
			err = db.Ping()
			if err == nil {
				break
			}
		}
		log.Printf("Esperando a PostgreSQL (intento %d/25): %v", attempt, err)
		time.Sleep(1 * time.Second)
	}
	if err != nil {
		return nil, fmt.Errorf("no se pudo conectar a PostgreSQL: %w", err)
	}

	schema := `
CREATE TABLE IF NOT EXISTS checklist_tasks (
	id VARCHAR(80) PRIMARY KEY,
	day_num INT NOT NULL,
	day_title TEXT NOT NULL,
	position INT NOT NULL,
	is_subtask BOOLEAN NOT NULL DEFAULT FALSE,
	is_oral BOOLEAN NOT NULL DEFAULT FALSE,
	is_custom BOOLEAN NOT NULL DEFAULT FALSE,
	title_md TEXT NOT NULL,
	details_md TEXT NOT NULL DEFAULT '',
	completed BOOLEAN NOT NULL DEFAULT FALSE,
	completed_at TIMESTAMPTZ,
	notes TEXT NOT NULL DEFAULT '',
	updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS concept_progress (
	id INT PRIMARY KEY,
	block_code VARCHAR(24) NOT NULL,
	block_title TEXT NOT NULL,
	title_md TEXT NOT NULL,
	body_md TEXT NOT NULL,
	status VARCHAR(16) NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'repasar', 'dominado')),
	notes TEXT NOT NULL DEFAULT '',
	updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS change_progress (
	id INT PRIMARY KEY,
	title_md TEXT NOT NULL,
	plan_md TEXT NOT NULL,
	real_md TEXT NOT NULL,
	defense_md TEXT NOT NULL,
	mastered BOOLEAN NOT NULL DEFAULT FALSE,
	notes TEXT NOT NULL DEFAULT '',
	updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS study_path_progress (
	id INT PRIMARY KEY,
	status VARCHAR(16) NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'en_curso', 'dominado')),
	notes TEXT NOT NULL DEFAULT '',
	checked_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
	updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE study_path_progress
	ADD COLUMN IF NOT EXISTS checked_topics JSONB NOT NULL DEFAULT '[]'::jsonb;
`
	if _, err := db.Exec(schema); err != nil {
		return nil, fmt.Errorf("error aplicando esquema SQL: %w", err)
	}
	return db, nil
}

func SeedParsedDoc(db *sql.DB, doc *ParsedDoc) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	for _, t := range doc.Tasks {
		var completedAt interface{}
		if t.Completed {
			now := time.Now()
			completedAt = now
		}
		_, err := tx.Exec(`
			INSERT INTO checklist_tasks (id, day_num, day_title, position, is_subtask, is_oral, is_custom, title_md, details_md, completed, completed_at)
			VALUES ($1, $2, $3, $4, $5, $6, FALSE, $7, $8, $9, $10)
			ON CONFLICT (id) DO UPDATE SET
				day_num = EXCLUDED.day_num,
				day_title = EXCLUDED.day_title,
				position = EXCLUDED.position,
				is_subtask = EXCLUDED.is_subtask,
				is_oral = EXCLUDED.is_oral,
				title_md = EXCLUDED.title_md,
				details_md = EXCLUDED.details_md
		`, t.ID, t.DayNum, t.DayTitle, t.Position, t.IsSubtask, t.IsOral, t.TitleMD, t.DetailsMD, t.Completed, completedAt)
		if err != nil {
			return fmt.Errorf("error sincronizando tarea %s: %w", t.ID, err)
		}
	}

	for _, c := range doc.Concepts {
		_, err := tx.Exec(`
			INSERT INTO concept_progress (id, block_code, block_title, title_md, body_md, status)
			VALUES ($1, $2, $3, $4, $5, 'pendiente')
			ON CONFLICT (id) DO UPDATE SET
				block_code = EXCLUDED.block_code,
				block_title = EXCLUDED.block_title,
				title_md = EXCLUDED.title_md,
				body_md = EXCLUDED.body_md
		`, c.ID, c.BlockCode, c.BlockTitle, c.TitleMD, c.BodyMD)
		if err != nil {
			return fmt.Errorf("error sincronizando concepto %d: %w", c.ID, err)
		}
	}

	for _, ch := range doc.Changes {
		_, err := tx.Exec(`
			INSERT INTO change_progress (id, title_md, plan_md, real_md, defense_md, mastered)
			VALUES ($1, $2, $3, $4, $5, FALSE)
			ON CONFLICT (id) DO UPDATE SET
				title_md = EXCLUDED.title_md,
				plan_md = EXCLUDED.plan_md,
				real_md = EXCLUDED.real_md,
				defense_md = EXCLUDED.defense_md
		`, ch.ID, ch.TitleMD, ch.PlanMD, ch.RealMD, ch.DefenseMD)
		if err != nil {
			return fmt.Errorf("error sincronizando cambio %d: %w", ch.ID, err)
		}
	}

	return tx.Commit()
}

func ListTasks(db *sql.DB) ([]TaskItem, error) {
	rows, err := db.Query(`
		SELECT id, day_num, day_title, position, is_subtask, is_oral, is_custom, title_md, details_md, completed, completed_at, notes
		FROM checklist_tasks
		ORDER BY day_num ASC, position ASC, id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var out []TaskItem
	for rows.Next() {
		var t TaskItem
		var ca sql.NullTime
		if err := rows.Scan(&t.ID, &t.DayNum, &t.DayTitle, &t.Position, &t.IsSubtask, &t.IsOral, &t.IsCustom, &t.TitleMD, &t.DetailsMD, &t.Completed, &ca, &t.Notes); err != nil {
			return nil, err
		}
		if ca.Valid {
			tm := ca.Time
			t.CompletedAt = &tm
		}
		out = append(out, t)
	}
	return out, rows.Err()
}

func ListConcepts(db *sql.DB) ([]ConceptItem, error) {
	rows, err := db.Query(`
		SELECT id, block_code, block_title, title_md, body_md, status, notes
		FROM concept_progress
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var out []ConceptItem
	for rows.Next() {
		var c ConceptItem
		if err := rows.Scan(&c.ID, &c.BlockCode, &c.BlockTitle, &c.TitleMD, &c.BodyMD, &c.Status, &c.Notes); err != nil {
			return nil, err
		}
		out = append(out, c)
	}
	return out, rows.Err()
}

func ListChanges(db *sql.DB) ([]ChangeItem, error) {
	rows, err := db.Query(`
		SELECT id, title_md, plan_md, real_md, defense_md, mastered, notes
		FROM change_progress
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var out []ChangeItem
	for rows.Next() {
		var c ChangeItem
		if err := rows.Scan(&c.ID, &c.TitleMD, &c.PlanMD, &c.RealMD, &c.DefenseMD, &c.Mastered, &c.Notes); err != nil {
			return nil, err
		}
		out = append(out, c)
	}
	return out, rows.Err()
}

func SeedStudyPath(db *sql.DB) error {
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	for _, l := range DefaultStudyPath() {
		if _, err := tx.Exec(`
			INSERT INTO study_path_progress (id, status, notes)
			VALUES ($1, 'pendiente', '')
			ON CONFLICT (id) DO NOTHING
		`, l.ID); err != nil {
			return fmt.Errorf("error inicializando leccion %d: %w", l.ID, err)
		}
	}
	return tx.Commit()
}

func ListStudyPath(db *sql.DB) ([]StudyLesson, error) {
	rows, err := db.Query(`SELECT id, status, notes, checked_topics FROM study_path_progress`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	type prog struct {
		status        string
		notes         string
		checkedTopics []int
	}
	byID := make(map[int]prog)
	for rows.Next() {
		var id int
		var st, notes string
		var rawChecked []byte
		if err := rows.Scan(&id, &st, &notes, &rawChecked); err != nil {
			return nil, err
		}
		var checked []int
		if len(rawChecked) > 0 {
			_ = json.Unmarshal(rawChecked, &checked)
		}
		if checked == nil {
			checked = []int{}
		}
		byID[id] = prog{status: st, notes: notes, checkedTopics: checked}
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}

	lessons := DefaultStudyPath()
	for i := range lessons {
		if p, ok := byID[lessons[i].ID]; ok {
			lessons[i].Status = p.status
			lessons[i].Notes = p.notes
			lessons[i].CheckedTopics = p.checkedTopics
		} else {
			lessons[i].Status = "pendiente"
			lessons[i].CheckedTopics = []int{}
		}
	}
	return lessons, nil
}
