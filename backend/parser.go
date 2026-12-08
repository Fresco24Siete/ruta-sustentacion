package main

import (
	"fmt"
	"os"
	"regexp"
	"strconv"
	"strings"
)

type ObjectiveRow struct {
	Objective string `json:"objective"`
	Level     string `json:"level"`
	Status    string `json:"status"`
}

type ActivityRow struct {
	Phase     string `json:"phase"`
	PhaseCode string `json:"phase_code"`
	Activity  string `json:"activity"`
	Code      string `json:"code"`
	Weeks     string `json:"weeks"`
	State     string `json:"state"`
	Evidence  string `json:"evidence"`
}

type TechDecisionRow struct {
	Component     string `json:"component"`
	Chosen        string `json:"chosen"`
	Justification string `json:"justification"`
}

type ParsedDoc struct {
	Title         string            `json:"title"`
	AlertTitle    string            `json:"alert_title"`
	AlertIntro    string            `json:"alert_intro"`
	AlertPoints   []string          `json:"alert_points"`
	Diagnosis     string            `json:"diagnosis"`
	Objectives    []ObjectiveRow    `json:"objectives"`
	Activities    []ActivityRow     `json:"activities"`
	Changes       []ChangeItem      `json:"changes"`
	TechDecisions []TechDecisionRow `json:"tech_decisions"`
	Concepts      []ConceptItem     `json:"concepts"`
	Tasks         []TaskItem        `json:"tasks"`
}

var (
	reChangeHeader  = regexp.MustCompile(`^###\s+(\d+)\.\s+(.+)$`)
	reConceptHeader = regexp.MustCompile(`^(\d+)\.\s+\*\*(.+?)\*\*:?\s*(.*)$`)
	reDayHeader     = regexp.MustCompile(`^###\s+Día\s+(\d+)\s+[—-]\s+(.+)$`)
	reTopTask       = regexp.MustCompile(`^- \[([ xX])\]\s+(.+)$`)
	reSubTask       = regexp.MustCompile(`^\s+- \[([ xX])\]\s+(.+)$`)
	reActCode       = regexp.MustCompile(`\*\*(A\d\.\d)\*\*`)
	rePhaseCode     = regexp.MustCompile(`\*\*(F\d)`)
)

func splitTableRow(line string) []string {
	trimmed := strings.TrimSpace(line)
	if !strings.HasPrefix(trimmed, "|") || !strings.HasSuffix(trimmed, "|") {
		return nil
	}
	inner := strings.TrimSuffix(strings.TrimPrefix(trimmed, "|"), "|")
	parts := strings.Split(inner, "|")
	out := make([]string, len(parts))
	for i, p := range parts {
		out[i] = strings.TrimSpace(p)
	}
	return out
}

func isTableSeparator(cols []string) bool {
	if len(cols) == 0 {
		return false
	}
	for _, c := range cols {
		clean := strings.Trim(c, "-: ")
		if clean != "" {
			return false
		}
	}
	return true
}

func ParseRutaMarkdown(mdPath string) (*ParsedDoc, error) {
	raw, err := os.ReadFile(mdPath)
	if err != nil {
		return nil, err
	}
	text := strings.ReplaceAll(string(raw), "\r\n", "\n")
	lines := strings.Split(text, "\n")

	doc := &ParsedDoc{}
	section := 0

	// Section 3 state
	var curChange *ChangeItem
	curChangeField := ""

	// Section 5 state
	curBlockCode := ""
	curBlockTitle := ""
	var curConcept *ConceptItem

	// Section 6 state
	curDayNum := 0
	curDayTitle := ""
	dayTaskSeq := 0
	var curTask *TaskItem

	flushChange := func() {
		if curChange != nil {
			doc.Changes = append(doc.Changes, *curChange)
			curChange = nil
			curChangeField = ""
		}
	}
	flushConcept := func() {
		if curConcept != nil {
			curConcept.BodyMD = strings.TrimSpace(curConcept.BodyMD)
			doc.Concepts = append(doc.Concepts, *curConcept)
			curConcept = nil
		}
	}
	flushTask := func() {
		if curTask != nil {
			curTask.DetailsMD = strings.TrimSpace(curTask.DetailsMD)
			doc.Tasks = append(doc.Tasks, *curTask)
			curTask = nil
		}
	}

	lastPhase := ""
	lastPhaseCode := ""

	for _, line := range lines {
		trim := strings.TrimSpace(line)

		if strings.HasPrefix(trim, "# ") && doc.Title == "" {
			doc.Title = strings.TrimPrefix(trim, "# ")
			continue
		}

		// Alert block before section 1
		if section == 0 && strings.HasPrefix(trim, ">") {
			q := strings.TrimSpace(strings.TrimPrefix(trim, ">"))
			if q == "[!IMPORTANT]" || q == "" {
				continue
			}
			if doc.AlertTitle == "" && strings.HasPrefix(q, "**") {
				doc.AlertTitle = q
				continue
			}
			if len(q) > 2 && q[0] >= '1' && q[0] <= '9' && q[1] == '.' {
				doc.AlertPoints = append(doc.AlertPoints, q)
			} else if doc.AlertIntro == "" {
				doc.AlertIntro = q
			}
			continue
		}

		// Top-level sections
		if strings.HasPrefix(trim, "## 1.") {
			section = 1
			continue
		} else if strings.HasPrefix(trim, "## 2.") {
			section = 2
			continue
		} else if strings.HasPrefix(trim, "## 3.") {
			section = 3
			continue
		} else if strings.HasPrefix(trim, "## 4.") {
			flushChange()
			section = 4
			continue
		} else if strings.HasPrefix(trim, "## 5.") {
			section = 5
			continue
		} else if strings.HasPrefix(trim, "## 6.") {
			flushConcept()
			section = 6
			continue
		}

		switch section {
		case 1:
			if strings.HasPrefix(trim, "**Diagnóstico global:**") {
				doc.Diagnosis = trim
				continue
			}
			cols := splitTableRow(trim)
			if len(cols) == 3 && !isTableSeparator(cols) && !strings.Contains(cols[0], "Objetivo Específico") {
				doc.Objectives = append(doc.Objectives, ObjectiveRow{
					Objective: cols[0],
					Level:     cols[1],
					Status:    cols[2],
				})
			}

		case 2:
			cols := splitTableRow(trim)
			if len(cols) == 5 && !isTableSeparator(cols) && !strings.Contains(cols[0], "Fase / Hito") {
				if cols[0] != "" {
					lastPhase = cols[0]
					if m := rePhaseCode.FindStringSubmatch(cols[0]); len(m) > 1 {
						lastPhaseCode = m[1]
					}
				}
				code := ""
				if m := reActCode.FindStringSubmatch(cols[1]); len(m) > 1 {
					code = m[1]
				}
				doc.Activities = append(doc.Activities, ActivityRow{
					Phase:     lastPhase,
					PhaseCode: lastPhaseCode,
					Activity:  cols[1],
					Code:      code,
					Weeks:     cols[2],
					State:     cols[3],
					Evidence:  cols[4],
				})
			}

		case 3:
			if trim == "---" {
				continue
			}
			if m := reChangeHeader.FindStringSubmatch(trim); len(m) == 3 {
				flushChange()
				id, _ := strconv.Atoi(m[1])
				curChange = &ChangeItem{
					ID:      id,
					TitleMD: strings.TrimSpace(m[2]),
				}
				continue
			}
			if curChange != nil {
				if strings.HasPrefix(trim, "- **En el Plan EISI") {
					curChangeField = "plan"
					idx := strings.Index(trim, ":**")
					if idx != -1 {
						curChange.PlanMD = strings.TrimSpace(trim[idx+3:])
					}
				} else if strings.HasPrefix(trim, "- **En el proyecto real") || strings.HasPrefix(trim, "- **En el repositorio") {
					curChangeField = "real"
					idx := strings.Index(trim, ":**")
					if idx != -1 {
						curChange.RealMD = strings.TrimSpace(trim[idx+3:])
					}
				} else if strings.HasPrefix(trim, "- **Respuesta para el jurado:**") {
					curChangeField = "defense"
					curChange.DefenseMD = strings.TrimSpace(strings.TrimPrefix(trim, "- **Respuesta para el jurado:**"))
				} else if strings.HasPrefix(line, "  -") && curChangeField != "" {
					sub := strings.TrimSpace(line)
					if curChangeField == "plan" {
						if curChange.PlanMD != "" {
							curChange.PlanMD += "\n"
						}
						curChange.PlanMD += sub
					} else if curChangeField == "real" {
						if curChange.RealMD != "" {
							curChange.RealMD += "\n"
						}
						curChange.RealMD += sub
					}
				}
			}

		case 4:
			cols := splitTableRow(trim)
			if len(cols) == 3 && !isTableSeparator(cols) && !strings.Contains(cols[0], "Componente") {
				doc.TechDecisions = append(doc.TechDecisions, TechDecisionRow{
					Component:     cols[0],
					Chosen:        cols[1],
					Justification: cols[2],
				})
			}

		case 5:
			if trim == "---" || trim == "" {
				continue
			}
			if strings.HasPrefix(trim, "### Bloque ") {
				flushConcept()
				heading := strings.TrimPrefix(trim, "### ")
				parts := strings.SplitN(heading, "—", 2)
				curBlockCode = strings.TrimSpace(parts[0])
				curBlockTitle = heading
				continue
			}
			if m := reConceptHeader.FindStringSubmatch(trim); len(m) == 4 && curBlockCode != "" {
				flushConcept()
				id, _ := strconv.Atoi(m[1])
				title := strings.TrimSuffix(strings.TrimSpace(m[2]), ":")
				body := strings.TrimSpace(m[3])
				curConcept = &ConceptItem{
					ID:         id,
					BlockCode:  curBlockCode,
					BlockTitle: curBlockTitle,
					TitleMD:    title,
					BodyMD:     body,
				}
				continue
			}
			if curConcept != nil && (strings.HasPrefix(line, "   ") || strings.HasPrefix(trim, "- ") || strings.HasPrefix(trim, "$$")) {
				if curConcept.BodyMD != "" {
					curConcept.BodyMD += "\n"
				}
				curConcept.BodyMD += trim
			}

		case 6:
			if trim == "---" || trim == "" {
				continue
			}
			if m := reDayHeader.FindStringSubmatch(trim); len(m) == 3 {
				flushTask()
				curDayNum, _ = strconv.Atoi(m[1])
				curDayTitle = fmt.Sprintf("Día %d — %s", curDayNum, strings.TrimSpace(m[2]))
				dayTaskSeq = 0
				continue
			}
			if curDayNum == 0 {
				continue
			}
			if m := reTopTask.FindStringSubmatch(line); len(m) == 3 {
				flushTask()
				dayTaskSeq++
				checked := strings.EqualFold(m[1], "x")
				txt := strings.TrimSpace(m[2])
				isOral := strings.Contains(txt, "Autoevaluación oral") || strings.Contains(txt, "preguntas de fuego") || strings.Contains(txt, "simulacro")
				curTask = &TaskItem{
					ID:        fmt.Sprintf("d%02d-t%02d", curDayNum, dayTaskSeq),
					DayNum:    curDayNum,
					DayTitle:  curDayTitle,
					Position:  dayTaskSeq,
					IsSubtask: false,
					IsOral:    isOral,
					TitleMD:   txt,
					Completed: checked,
				}
				continue
			}
			if m := reSubTask.FindStringSubmatch(line); len(m) == 3 {
				flushTask()
				dayTaskSeq++
				checked := strings.EqualFold(m[1], "x")
				txt := strings.TrimSpace(m[2])
				curTask = &TaskItem{
					ID:        fmt.Sprintf("d%02d-t%02d", curDayNum, dayTaskSeq),
					DayNum:    curDayNum,
					DayTitle:  curDayTitle,
					Position:  dayTaskSeq,
					IsSubtask: true,
					IsOral:    true,
					TitleMD:   txt,
					Completed: checked,
				}
				continue
			}
			if curTask != nil && strings.HasPrefix(line, "  ") {
				if curTask.DetailsMD != "" {
					curTask.DetailsMD += "\n"
				}
				curTask.DetailsMD += trim
			}
		}
	}

	flushChange()
	flushConcept()
	flushTask()

	return doc, nil
}

// SyncCheckboxToMarkdown updates the `- [ ]` / `- [x]` checkboxes in RUTA_SUSTENTACION_AVA.md
// so the markdown file on disk reflects the current database state.
func SyncCheckboxToMarkdown(mdPath string, completedByID map[string]bool) error {
	raw, err := os.ReadFile(mdPath)
	if err != nil {
		return err
	}
	text := strings.ReplaceAll(string(raw), "\r\n", "\n")
	lines := strings.Split(text, "\n")

	inSec6 := false
	curDayNum := 0
	dayTaskSeq := 0

	for i, line := range lines {
		trim := strings.TrimSpace(line)
		if strings.HasPrefix(trim, "## 6.") {
			inSec6 = true
			continue
		}
		if !inSec6 {
			continue
		}
		if m := reDayHeader.FindStringSubmatch(trim); len(m) == 3 {
			curDayNum, _ = strconv.Atoi(m[1])
			dayTaskSeq = 0
			continue
		}
		if curDayNum == 0 {
			continue
		}
		if m := reTopTask.FindStringSubmatch(line); len(m) == 3 {
			dayTaskSeq++
			id := fmt.Sprintf("d%02d-t%02d", curDayNum, dayTaskSeq)
			if done, ok := completedByID[id]; ok {
				mark := " "
				if done {
					mark = "x"
				}
				lines[i] = fmt.Sprintf("- [%s] %s", mark, m[2])
			}
		} else if m := reSubTask.FindStringSubmatch(line); len(m) == 3 {
			dayTaskSeq++
			id := fmt.Sprintf("d%02d-t%02d", curDayNum, dayTaskSeq)
			if done, ok := completedByID[id]; ok {
				mark := " "
				if done {
					mark = "x"
				}
				lines[i] = fmt.Sprintf("  - [%s] %s", mark, m[2])
			}
		}
	}

	return os.WriteFile(mdPath, []byte(strings.Join(lines, "\n")), 0644)
}
