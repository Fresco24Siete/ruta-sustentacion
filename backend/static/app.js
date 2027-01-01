const state = {
  data: null,
  selectedDay: "all",
  taskFilter: "all",
  taskSearch: "",
  conceptBlock: "all",
  conceptStatus: "all",
  conceptSearch: "",
  phaseFilter: "all",
  juryQuizMode: false,
  revealedChanges: new Set(),
  openTaskNotes: new Set(),
  openConceptNotes: new Set(),
  studyStage: "all",
  studySearch: "",
  selectedLessonId: 1,
  revealedLessonAnswers: new Set(),
};

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatLaTeX(expr) {
  return expr
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\overline\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1) / ($2)")
    .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
    .replace(/\\sigma/g, "σ")
    .replace(/\\delta/g, "δ")
    .replace(/\\approx/g, "≈")
    .replace(/\\ge/g, "≥")
    .replace(/\\le/g, "≤")
    .replace(/\\neq/g, "≠")
    .replace(/\\land/g, "∧")
    .replace(/\\times/g, "×")
    .replace(/\\to/g, "→")
    .replace(/\\quad/g, "  ")
    .replace(/\\;/g, " ");
}

function renderInlineMD(raw) {
  if (!raw) return "";
  let s = String(raw).replace(/<br\s*\/?>/gi, "[[BR]]");
  s = escapeHTML(s);
  s = s.replace(/\[\[BR\]\]/g, "<br>");

  // Display / inline math
  s = s.replace(/\$\$([^$]+)\$\$/g, (_, m) => `<span class="math-expr">${formatLaTeX(m)}</span>`);
  s = s.replace(/\$([^$]+)\$/g, (_, m) => `<span class="math-expr">${formatLaTeX(m)}</span>`);

  // Markdown links [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    if (url.includes("EISI_2026-05-30_14-31-33_pg1435.pdf")) {
      return `<a href="#pdf" class="file-chip js-open-eisi" title="Ver Plan Oficial EISI en el visor integrado">📕 ${label}</a>`;
    }
    const cleanPath = url.replace(/^file:\/\//, "");
    return `<button type="button" class="file-chip js-copy-path" data-path="${cleanPath}" title="Clic para copiar ruta: ${cleanPath}">📄 ${label}</button>`;
  });

  // Inline code
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  // Bold & italic
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  return s;
}

function renderMultilineMD(raw) {
  if (!raw) return "";
  const lines = String(raw).split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length === 1) return renderInlineMD(lines[0]);
  const items = lines
    .map((l) => l.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, ""))
    .map((l) => `<li>${renderInlineMD(l)}</li>`)
    .join("");
  return `<ul class="task-details">${items}</ul>`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

async function apiFetch(url, opts = {}) {
  const dbPill = document.getElementById("db-status");
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...opts,
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || `HTTP ${res.status}`);
    }
    dbPill.classList.remove("status-err");
    return await res.json();
  } catch (err) {
    dbPill.classList.add("status-err");
    showToast(`Error: ${err.message}`);
    throw err;
  }
}

async function loadState() {
  state.data = await apiFetch("/api/state");
  const lessons = state.data.study_path || [];
  if (lessons.length > 0 && !lessons.some((l) => l.id === state.selectedLessonId)) {
    const firstPending = lessons.find((l) => l.status !== "dominado") || lessons[0];
    state.selectedLessonId = firstPending.id;
  } else if (lessons.length > 0 && state.selectedLessonId === 1) {
    const firstPending = lessons.find((l) => l.status !== "dominado");
    if (firstPending) state.selectedLessonId = firstPending.id;
  }
  renderAll();
}

function recomputeStatsLocal() {
  if (!state.data) return;
  const tasks = state.data.tasks || [];
  const concepts = state.data.concepts || [];
  const changes = state.data.changes || [];
  const studyPath = state.data.study_path || [];

  state.data.stats = {
    total_tasks: tasks.length,
    completed_tasks: tasks.filter((t) => t.completed).length,
    oral_total: tasks.filter((t) => t.is_oral).length,
    oral_completed: tasks.filter((t) => t.is_oral && t.completed).length,
    concepts_total: concepts.length,
    concepts_dominated: concepts.filter((c) => c.status === "dominado").length,
    concepts_review: concepts.filter((c) => c.status === "repasar").length,
    changes_total: changes.length,
    changes_mastered: changes.filter((ch) => ch.mastered).length,
    study_path_total: studyPath.length,
    study_path_dominated: studyPath.filter((l) => l.status === "dominado").length,
    study_path_in_progress: studyPath.filter((l) => l.status === "en_curso").length,
  };
}

function renderKPIs() {
  const st = state.data.stats;
  const pathPct = st.study_path_total ? Math.round((st.study_path_dominated / st.study_path_total) * 100) : 0;
  const taskPct = st.total_tasks ? Math.round((st.completed_tasks / st.total_tasks) * 100) : 0;
  const oralPct = st.oral_total ? Math.round((st.oral_completed / st.oral_total) * 100) : 0;
  const conPct = st.concepts_total ? Math.round((st.concepts_dominated / st.concepts_total) * 100) : 0;
  const chgPct = st.changes_total ? Math.round((st.changes_mastered / st.changes_total) * 100) : 0;

  document.getElementById("kpi-path-num").textContent = `${st.study_path_dominated} / ${st.study_path_total}`;
  document.getElementById("kpi-path-bar").style.width = `${pathPct}%`;
  document.getElementById("kpi-path-pct").textContent = `${pathPct}% dominado · ${st.study_path_in_progress} en curso`;

  document.getElementById("kpi-tasks-num").textContent = `${st.completed_tasks} / ${st.total_tasks}`;
  document.getElementById("kpi-tasks-bar").style.width = `${taskPct}%`;
  document.getElementById("kpi-tasks-pct").textContent = `${taskPct}% completado`;

  document.getElementById("kpi-oral-num").textContent = `${st.oral_completed} / ${st.oral_total}`;
  document.getElementById("kpi-oral-bar").style.width = `${oralPct}%`;
  document.getElementById("kpi-oral-pct").textContent = `${oralPct}% respondidas en voz alta`;

  document.getElementById("kpi-concepts-num").textContent = `${st.concepts_dominated} / ${st.concepts_total}`;
  document.getElementById("kpi-concepts-bar").style.width = `${conPct}%`;
  document.getElementById("kpi-concepts-pct").textContent = `${st.concepts_review} marcados para repasar`;

  document.getElementById("kpi-changes-num").textContent = `${st.changes_mastered} / ${st.changes_total}`;
  document.getElementById("kpi-changes-bar").style.width = `${chgPct}%`;
  document.getElementById("kpi-changes-pct").textContent = `${chgPct}% listos para el jurado`;
}

function renderAlert() {
  const d = state.data;
  const pts = (d.alert_points || [])
    .map((p) => p.replace(/^\d+\.\s+/, ""))
    .map((p) => `<li>${renderInlineMD(p)}</li>`)
    .join("");
  document.getElementById("alert-content").innerHTML = `
    <p style="margin:0 0 0.4rem">${renderInlineMD(d.alert_intro)}</p>
    <ol>${pts}</ol>
  `;
}

function renderChecklist() {
  const tasks = state.data.tasks || [];
  const byDay = new Map();
  for (const t of tasks) {
    if (!byDay.has(t.day_num)) {
      byDay.set(t.day_num, { dayNum: t.day_num, dayTitle: t.day_title, items: [] });
    }
    byDay.get(t.day_num).items.push(t);
  }
  const days = Array.from(byDay.values()).sort((a, b) => a.dayNum - b.dayNum);

  // Day selector pills
  const pillsEl = document.getElementById("day-pills");
  let pillsHTML = `<button type="button" class="day-pill ${state.selectedDay === "all" ? "active" : ""}" data-day="all">Todos (${tasks.length})</button>`;
  for (const d of days) {
    const doneCount = d.items.filter((i) => i.completed).length;
    const allDone = d.items.length > 0 && doneCount === d.items.length;
    const label = d.dayNum === 11 ? "Extra" : `Día ${d.dayNum}`;
    pillsHTML += `
      <button type="button" class="day-pill ${String(state.selectedDay) === String(d.dayNum) ? "active" : ""} ${allDone ? "done" : ""}" data-day="${d.dayNum}">
        ${allDone ? "✓ " : ""}${label} (${doneCount}/${d.items.length})
      </button>
    `;
  }
  pillsEl.innerHTML = pillsHTML;

  // Filter tasks
  const q = state.taskSearch.trim().toLowerCase();
  const container = document.getElementById("days-container");
  let html = "";

  for (const d of days) {
    if (state.selectedDay !== "all" && String(d.dayNum) !== String(state.selectedDay)) continue;

    const visibleItems = d.items.filter((t) => {
      if (state.taskFilter === "pending" && t.completed) return false;
      if (state.taskFilter === "done" && !t.completed) return false;
      if (state.taskFilter === "oral" && !t.is_oral) return false;
      if (q) {
        const hay = `${t.title_md} ${t.details_md} ${t.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (visibleItems.length === 0) continue;

    const doneCount = d.items.filter((i) => i.completed).length;
    const allDone = doneCount === d.items.length;

    html += `
      <article class="day-card">
        <div class="day-header">
          <h2>${renderInlineMD(d.dayTitle)}</h2>
          <div class="day-meta">
            <span class="day-count">${doneCount} / ${d.items.length} listas</span>
            <button type="button" class="btn btn-sm js-toggle-day" data-day="${d.dayNum}" data-target="${!allDone}">
              ${allDone ? "Desmarcar día" : "✓ Marcar día"}
            </button>
          </div>
        </div>
        <div class="tasks-list">
          ${visibleItems.map((t) => renderTaskRow(t)).join("")}
        </div>
      </article>
    `;
  }

  container.innerHTML = html || `<div class="card"><p class="muted">No hay tareas que coincidan con el filtro actual.</p></div>`;
}

function renderTaskRow(t) {
  const noteOpen = state.openTaskNotes.has(t.id);
  const hasNotes = Boolean(t.notes && t.notes.trim());
  return `
    <div class="task-row ${t.is_subtask ? "subtask" : ""} ${t.completed ? "completed" : ""}" data-task-id="${t.id}">
      <input type="checkbox" class="task-check js-task-check" data-id="${t.id}" ${t.completed ? "checked" : ""} aria-label="Completar tarea" />
      <div class="task-body">
        <div class="task-top">
          <div class="task-title">${renderInlineMD(t.title_md)}</div>
          <div class="task-badges">
            ${t.is_oral ? `<span class="badge badge-oral">🎤 Oral / Jurado</span>` : ""}
            ${hasNotes ? `<span class="badge badge-note">📝 Con apuntes</span>` : ""}
            <button type="button" class="btn btn-sm btn-ghost js-toggle-note" data-id="${t.id}">
              ${noteOpen ? "Cerrar apuntes" : "📝 Apuntes"}
            </button>
            ${t.is_custom ? `<button type="button" class="btn btn-sm btn-danger js-delete-task" data-id="${t.id}" title="Eliminar tarea personalizada">✕</button>` : ""}
          </div>
        </div>
        ${t.details_md ? renderMultilineMD(t.details_md) : ""}
        <div class="notes-box ${noteOpen ? "" : "hidden"}" id="note-box-${t.id}">
          <textarea rows="3" class="js-task-note-input" data-id="${t.id}" placeholder="Escribe aquí tu resumen, puntos clave o tu respuesta de 90 segundos para el jurado...">${escapeHTML(t.notes || "")}</textarea>
          <div class="notes-actions">
            <span>Se guarda en PostgreSQL local</span>
            <button type="button" class="btn btn-sm btn-primary js-save-task-note" data-id="${t.id}">Guardar apunte</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderConcepts() {
  const concepts = state.data.concepts || [];
  const q = state.conceptSearch.trim().toLowerCase();

  const filtered = concepts.filter((c) => {
    if (state.conceptBlock !== "all" && c.block_code !== state.conceptBlock) return false;
    if (state.conceptStatus !== "all" && c.status !== state.conceptStatus) return false;
    if (q) {
      const hay = `${c.block_title} ${c.title_md} ${c.body_md} ${c.notes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const el = document.getElementById("concepts-container");
  el.innerHTML = filtered
    .map((c) => {
      const noteOpen = state.openConceptNotes.has(c.id) || Boolean(c.notes && c.notes.trim());
      return `
      <article class="concept-card status-${c.status}">
        <div>
          <div class="concept-meta">
            <span class="badge badge-purple">${escapeHTML(c.block_code)}</span>
            <span class="muted" style="font-size:0.78rem">#${c.id}</span>
          </div>
          <h3>${renderInlineMD(c.title_md)}</h3>
          <div class="concept-body">${renderMultilineMD(c.body_md)}</div>
        </div>
        <div>
          <div class="notes-box ${noteOpen ? "" : "hidden"}" style="margin-bottom:0.6rem">
            <textarea rows="2" class="js-concept-note-input" data-id="${c.id}" placeholder="Tus palabras clave para explicar este concepto...">${escapeHTML(c.notes || "")}</textarea>
            <div class="notes-actions">
              <span>Apunte personal</span>
              <button type="button" class="btn btn-sm btn-primary js-save-concept-note" data-id="${c.id}">Guardar</button>
            </div>
          </div>
          <div class="concept-footer">
            <div class="segmented">
              <button type="button" class="seg-btn js-concept-status ${c.status === "pendiente" ? "active" : ""}" data-id="${c.id}" data-status="pendiente">⏳ Pendiente</button>
              <button type="button" class="seg-btn js-concept-status ${c.status === "repasar" ? "active" : ""}" data-id="${c.id}" data-status="repasar">🔄 Repasar</button>
              <button type="button" class="seg-btn js-concept-status ${c.status === "dominado" ? "active" : ""}" data-id="${c.id}" data-status="dominado">✅ Dominado</button>
            </div>
            <button type="button" class="btn btn-sm btn-ghost js-toggle-concept-note" data-id="${c.id}">📝</button>
          </div>
        </div>
      </article>
    `;
    })
    .join("") || `<div class="card"><p class="muted">Ningún concepto coincide con la búsqueda.</p></div>`;
}

function renderChanges() {
  const changes = state.data.changes || [];
  const el = document.getElementById("changes-container");

  el.innerHTML = changes
    .map((ch) => {
      const masked = state.juryQuizMode && !state.revealedChanges.has(ch.id);
      return `
      <article class="change-card ${ch.mastered ? "mastered" : ""}">
        <div class="change-head">
          <h3>#${ch.id}. ${renderInlineMD(ch.title_md)}</h3>
          <label class="checkbox-inline" style="margin:0; cursor:pointer">
            <input type="checkbox" class="task-check js-change-mastered" data-id="${ch.id}" ${ch.mastered ? "checked" : ""} />
            <span style="font-size:0.84rem; font-weight:700">Sé defenderlo</span>
          </label>
        </div>

        <div class="change-cols">
          <div class="change-box">
            <div class="change-box-label">📋 En el Plan Oficial EISI (pg1435)</div>
            <div>${renderMultilineMD(ch.plan_md)}</div>
          </div>
          <div class="change-box">
            <div class="change-box-label">⚙️ En el Proyecto Real (/home/bryan/AVA)</div>
            <div>${renderMultilineMD(ch.real_md)}</div>
          </div>
        </div>

        ${
          masked
            ? `<div class="defense-masked">
                <p style="margin:0 0 0.5rem; font-size:0.88rem">🎤 <strong>Intenta responderle al jurado en voz alta primero</strong> y luego compara tu argumento:</p>
                <button type="button" class="btn btn-primary js-reveal-change" data-id="${ch.id}">👁️ Revelar argumento de defensa</button>
              </div>`
            : `<div class="defense-box">
                <div class="change-box-label" style="color:var(--accent)">🛡️ Respuesta sugerida ante el jurado</div>
                <div>${renderInlineMD(ch.defense_md)}</div>
              </div>`
        }
      </article>
    `;
    })
    .join("");
}

function renderCompliance() {
  const d = state.data;
  document.getElementById("diagnosis-text").innerHTML = renderInlineMD(d.diagnosis || "");

  document.getElementById("objectives-container").innerHTML = (d.objectives || [])
    .map((o) => {
      const isPartial = o.level.toLowerCase().includes("parcial");
      return `
      <div class="oe-card">
        <div class="oe-title">${renderInlineMD(o.objective)}</div>
        <span class="badge ${isPartial ? "badge-warn" : "badge-ok"}">${renderInlineMD(o.level)}</span>
        <div class="oe-status">${renderInlineMD(o.status)}</div>
      </div>
    `;
    })
    .join("");

  const acts = (d.activities || []).filter(
    (a) => state.phaseFilter === "all" || a.phase_code === state.phaseFilter
  );
  document.getElementById("activities-tbody").innerHTML = acts
    .map((a) => {
      const stLower = a.state.toLowerCase();
      const badgeCls = stLower.includes("parcial") || stLower.includes("pendiente")
        ? "badge-warn"
        : "badge-ok";
      return `
      <tr>
        <td>${renderInlineMD(a.phase)}</td>
        <td>${renderInlineMD(a.activity)}</td>
        <td style="white-space:nowrap">${renderInlineMD(a.weeks)}</td>
        <td><span class="badge ${badgeCls}">${renderInlineMD(a.state)}</span></td>
        <td>${renderInlineMD(a.evidence)}</td>
      </tr>
    `;
    })
    .join("");

  document.getElementById("tech-tbody").innerHTML = (d.tech_decisions || [])
    .map(
      (t) => `
      <tr>
        <td>${renderInlineMD(t.component)}</td>
        <td>${renderInlineMD(t.chosen)}</td>
        <td>${renderInlineMD(t.justification)}</td>
      </tr>
    `
    )
    .join("");
}

function renderStudyPath() {
  const lessons = state.data.study_path || [];
  const railEl = document.getElementById("study-rail");
  const readerEl = document.getElementById("study-reader");
  if (!railEl || !readerEl) return;

  const q = state.studySearch.trim().toLowerCase();
  const visible = lessons.filter((l) => {
    if (state.studyStage !== "all" && String(l.stage_num) !== String(state.studyStage)) return false;
    if (q) {
      const termsTxt = (l.terms || []).map((t) => `${t.term} ${t.definition}`).join(" ");
      const stepsTxt = (l.protocol_steps || []).join(" ");
      const hay = `${l.stage_title} ${l.title} ${l.subtitle} ${l.why_it_matters} ${stepsTxt} ${termsTxt} ${l.in_ava} ${l.jury_question} ${l.notes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (visible.length > 0 && !visible.some((l) => l.id === state.selectedLessonId)) {
    state.selectedLessonId = visible[0].id;
  }

  // Group visible lessons by stage
  const stages = new Map();
  for (const l of visible) {
    if (!stages.has(l.stage_num)) {
      stages.set(l.stage_num, { stageNum: l.stage_num, stageTitle: l.stage_title, items: [] });
    }
    stages.get(l.stage_num).items.push(l);
  }

  if (visible.length === 0) {
    railEl.innerHTML = `<div class="card"><p class="muted">Ninguna lección coincide con la búsqueda.</p></div>`;
    readerEl.innerHTML = `<div class="card"><p class="muted">Limpia el filtro o prueba otro término (ej. <code>LTI</code>, <code>HMAC</code>, <code>AST</code>, <code>Hake</code>).</p></div>`;
    return;
  }

  let railHTML = "";
  for (const stg of stages.values()) {
    const allInStage = lessons.filter((x) => x.stage_num === stg.stageNum);
    const doneInStage = allInStage.filter((x) => x.status === "dominado").length;
    railHTML += `
      <div class="rail-stage">
        <div class="rail-stage-head">
          <span>${escapeHTML(stg.stageTitle)}</span>
          <span class="rail-stage-count">${doneInStage}/${allInStage.length}</span>
        </div>
        <div class="rail-steps">
          ${stg.items
            .map((l) => {
              const icon = l.status === "dominado" ? "✓" : l.status === "en_curso" ? "◐" : String(l.id).padStart(2, "0");
              const isActive = l.id === state.selectedLessonId;
              return `
                <button type="button" class="rail-item status-${l.status} ${isActive ? "active" : ""}" data-lesson-id="${l.id}">
                  <span class="rail-node">${icon}</span>
                  <span class="rail-text">
                    <span class="rail-title">${renderInlineMD(l.title)}</span>
                    <span class="rail-sub">${l.est_minutes} min · ${l.terms ? l.terms.length : 0} términos</span>
                  </span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }
  railEl.innerHTML = railHTML;

  const cur = lessons.find((l) => l.id === state.selectedLessonId) || visible[0];
  const prevLesson = lessons.find((l) => l.id === cur.id - 1);
  const nextLesson = lessons.find((l) => l.id === cur.id + 1);
  const answerShown = state.revealedLessonAnswers.has(cur.id);

  const stepsHTML = (cur.protocol_steps || [])
    .map((step) => `<li>${renderMultilineMD(step.replace(/^\d+\.\s+/, ""))}</li>`)
    .join("");

  const termsHTML = (cur.terms || [])
    .map(
      (t) => `
      <div class="term-card">
        <div class="term-name">${renderInlineMD(t.term)}</div>
        <div class="term-def">${renderInlineMD(t.definition)}</div>
      </div>
    `
    )
    .join("");

  const relatedBadges = [
    ...(cur.related_concepts || []).map(
      (cid) => `<button type="button" class="file-chip js-jump-concept" data-concept-id="${cid}">🧠 Concepto #${cid}</button>`
    ),
    ...(cur.related_changes || []).map(
      (chid) => `<button type="button" class="file-chip js-jump-change" data-change-id="${chid}">⚖️ Cambio #${chid}</button>`
    ),
  ].join(" ");

  readerEl.innerHTML = `
    <article class="card lesson-card status-${cur.status}">
      <div class="lesson-header">
        <div>
          <div class="lesson-kicker">
            <span class="badge badge-purple">${escapeHTML(cur.stage_title)}</span>
            <span class="badge badge-note">Lección ${cur.id} de ${lessons.length}</span>
            <span class="muted" style="font-size:0.8rem">⏱ ~${cur.est_minutes} min</span>
          </div>
          <h2>${renderInlineMD(cur.title)}</h2>
          <p class="muted">${renderInlineMD(cur.subtitle)}</p>
        </div>
        <div class="segmented">
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "pendiente" ? "active" : ""}" data-id="${cur.id}" data-status="pendiente">⏳ Pendiente</button>
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "en_curso" ? "active" : ""}" data-id="${cur.id}" data-status="en_curso">📖 Estudiando</button>
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "dominado" ? "active" : ""}" data-id="${cur.id}" data-status="dominado">✅ Dominado</button>
        </div>
      </div>

      <div class="connection-strip">
        <div class="conn-pill">
          <span class="conn-label">⬅ Viene de</span>
          <span class="conn-val">${renderInlineMD(cur.comes_from)}</span>
        </div>
        <div class="conn-arrow">→</div>
        <div class="conn-pill conn-next">
          <span class="conn-label">➡ Conecta con</span>
          <span class="conn-val">${renderInlineMD(cur.leads_to)}</span>
        </div>
      </div>

      <div class="lesson-callout">
        <div class="lesson-section-label">🎯 Por qué importa para tu sustentación</div>
        <p style="margin:0">${renderInlineMD(cur.why_it_matters)}</p>
      </div>

      <div class="lesson-block">
        <div class="lesson-section-label">⚙️ Cómo funciona paso a paso (secuencia lógica y protocolo)</div>
        <ol class="protocol-steps">${stepsHTML}</ol>
      </div>

      <div class="lesson-block">
        <div class="lesson-section-label">📚 Protocolos y términos clave que debes dominar aquí</div>
        <div class="terms-grid">${termsHTML}</div>
      </div>

      <div class="lesson-block lesson-ava-anchor">
        <div class="lesson-section-label">💻 Dónde vive en tu proyecto real</div>
        <p style="margin:0 0 0.45rem">${renderInlineMD(cur.in_ava)}</p>
        ${relatedBadges ? `<div class="related-row"><span class="muted" style="font-size:0.78rem">Conexiones directas:</span> ${relatedBadges}</div>` : ""}
      </div>

      <div class="lesson-jury-box">
        <div class="lesson-section-label" style="color:var(--amber)">🎤 Autocomprobación — Si el jurado te pregunta...</div>
        <p class="jury-q">«${renderInlineMD(cur.jury_question)}»</p>
        ${
          answerShown
            ? `<div class="jury-a">
                <div class="change-box-label" style="color:var(--accent)">🛡️ Respuesta modelo (30–60 s)</div>
                <p style="margin:0">${renderInlineMD(cur.jury_answer)}</p>
              </div>`
            : `<button type="button" class="btn btn-sm js-reveal-lesson-answer" data-id="${cur.id}">👁️ Respóndela en voz alta y luego revela la respuesta modelo</button>`
        }
      </div>

      <div class="lesson-bridge-box">
        <div class="lesson-section-label" style="color:var(--blue)">🔗 Puente al siguiente tema</div>
        <p style="margin:0">${renderInlineMD(cur.bridge_text)}</p>
      </div>

      <div class="notes-box">
        <textarea rows="2" class="js-lesson-note-input" data-id="${cur.id}" placeholder="Escribe tus propias palabras, analogías o resumen de 30 segundos para esta lección...">${escapeHTML(cur.notes || "")}</textarea>
        <div class="notes-actions">
          <span>Apunte personal guardado en PostgreSQL</span>
          <button type="button" class="btn btn-sm btn-primary js-save-lesson-note" data-id="${cur.id}">Guardar apunte</button>
        </div>
      </div>

      <div class="lesson-nav-footer">
        <div>
          ${
            prevLesson
              ? `<button type="button" class="btn btn-ghost js-select-lesson" data-lesson-id="${prevLesson.id}">← #${prevLesson.id} Anterior</button>`
              : `<span></span>`
          }
        </div>
        <div class="lesson-nav-right">
          ${
            nextLesson
              ? `<button type="button" class="btn btn-ghost js-select-lesson" data-lesson-id="${nextLesson.id}">Siguiente #${nextLesson.id} →</button>
                 <button type="button" class="btn btn-primary js-complete-and-next" data-id="${cur.id}" data-next="${nextLesson.id}">✅ Marcar dominada y seguir →</button>`
              : `<button type="button" class="btn btn-primary js-complete-and-next" data-id="${cur.id}" data-next="0">🏆 Marcar ruta completada</button>`
          }
        </div>
      </div>
    </article>
  `;
}

function renderAll() {
  recomputeStatsLocal();
  renderKPIs();
  renderAlert();
  renderStudyPath();
  renderChecklist();
  renderConcepts();
  renderChanges();
  renderCompliance();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

// Event Delegation & Wire-up
document.addEventListener("DOMContentLoaded", () => {
  // Theme restore
  const savedTheme = localStorage.getItem("ava-ruta-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ava-ruta-theme", next);
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Task filter group
  document.getElementById("task-filter-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.taskFilter = btn.dataset.filter;
    document.querySelectorAll("#task-filter-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderChecklist();
  });

  document.getElementById("task-search").addEventListener("input", (e) => {
    state.taskSearch = e.target.value;
    renderChecklist();
  });

  // Day pills
  document.getElementById("day-pills").addEventListener("click", (e) => {
    const btn = e.target.closest(".day-pill");
    if (!btn) return;
    state.selectedDay = btn.dataset.day;
    renderChecklist();
  });

  // New task form
  const newForm = document.getElementById("new-task-form");
  document.getElementById("open-new-task").addEventListener("click", () => {
    newForm.classList.toggle("hidden");
  });
  document.getElementById("cancel-new-task").addEventListener("click", () => {
    newForm.classList.add("hidden");
  });
  newForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const day_num = Number(document.getElementById("new-task-day").value);
    const title_md = document.getElementById("new-task-title").value;
    const details_md = document.getElementById("new-task-details").value;
    const is_oral = document.getElementById("new-task-oral").checked;

    await apiFetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ day_num, title_md, details_md, is_oral }),
    });
    newForm.reset();
    newForm.classList.add("hidden");
    showToast("Tarea guardada en PostgreSQL ✓");
    await loadState();
  });

  // Study path filters & resume
  document.getElementById("study-stage-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.studyStage = btn.dataset.stage;
    document.querySelectorAll("#study-stage-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderStudyPath();
  });
  document.getElementById("study-search").addEventListener("input", (e) => {
    state.studySearch = e.target.value;
    renderStudyPath();
  });
  document.getElementById("study-resume-btn").addEventListener("click", () => {
    const lessons = (state.data && state.data.study_path) || [];
    const target = lessons.find((l) => l.status === "en_curso") || lessons.find((l) => l.status !== "dominado") || lessons[0];
    if (!target) return;
    state.studyStage = "all";
    state.studySearch = "";
    document.getElementById("study-search").value = "";
    document.querySelectorAll("#study-stage-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.stage === "all"));
    state.selectedLessonId = target.id;
    renderStudyPath();
    showToast(`Continuando en Lección #${target.id}: ${target.title}`);
  });

  // Concept filters
  document.getElementById("concept-block-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.conceptBlock = btn.dataset.block;
    document.querySelectorAll("#concept-block-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderConcepts();
  });
  document.getElementById("concept-status-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.conceptStatus = btn.dataset.status;
    document.querySelectorAll("#concept-status-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderConcepts();
  });
  document.getElementById("concept-search").addEventListener("input", (e) => {
    state.conceptSearch = e.target.value;
    renderConcepts();
  });

  // Jury quiz mode
  document.getElementById("jury-quiz-mode").addEventListener("change", (e) => {
    state.juryQuizMode = e.target.checked;
    state.revealedChanges.clear();
    renderChanges();
  });

  // Phase filter
  document.getElementById("phase-filter-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.phaseFilter = btn.dataset.phase;
    document.querySelectorAll("#phase-filter-group .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCompliance();
  });

  // PDF page jumps
  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.page;
      const frame = document.getElementById("pdf-iframe");
      frame.src = `/files/eisi.pdf#page=${p}`;
    });
  });

  // Global delegated clicks & changes
  document.body.addEventListener("click", async (e) => {
    // Copy file path chip
    const copyChip = e.target.closest(".js-copy-path");
    if (copyChip) {
      const p = copyChip.dataset.path;
      navigator.clipboard?.writeText(p);
      showToast(`Ruta copiada: ${p}`);
      return;
    }

    // Open EISI PDF tab
    if (e.target.closest(".js-open-eisi")) {
      e.preventDefault();
      switchTab("pdf");
      return;
    }

    // Toggle task note box
    const noteBtn = e.target.closest(".js-toggle-note");
    if (noteBtn) {
      const id = noteBtn.dataset.id;
      if (state.openTaskNotes.has(id)) state.openTaskNotes.delete(id);
      else state.openTaskNotes.add(id);
      renderChecklist();
      return;
    }

    // Save task note
    const saveNoteBtn = e.target.closest(".js-save-task-note");
    if (saveNoteBtn) {
      const id = saveNoteBtn.dataset.id;
      const ta = document.querySelector(`.js-task-note-input[data-id="${id}"]`);
      const notes = ta ? ta.value : "";
      await apiFetch(`/api/tasks/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes }),
      });
      const item = state.data.tasks.find((t) => t.id === id);
      if (item) item.notes = notes;
      showToast("Apunte guardado en PostgreSQL ✓");
      renderChecklist();
      return;
    }

    // Delete custom task
    const delBtn = e.target.closest(".js-delete-task");
    if (delBtn) {
      const id = delBtn.dataset.id;
      await apiFetch(`/api/tasks/${id}`, { method: "DELETE" });
      showToast("Tarea eliminada");
      await loadState();
      return;
    }

    // Mark/unmark entire day
    const dayBatchBtn = e.target.closest(".js-toggle-day");
    if (dayBatchBtn) {
      const day_num = Number(dayBatchBtn.dataset.day);
      const completed = dayBatchBtn.dataset.target === "true";
      await apiFetch("/api/days/batch", {
        method: "POST",
        body: JSON.stringify({ day_num, completed }),
      });
      state.data.tasks.forEach((t) => {
        if (t.day_num === day_num) t.completed = completed;
      });
      renderAll();
      showToast(`Día ${day_num} actualizado ✓`);
      return;
    }

    // Concept status
    const cStatusBtn = e.target.closest(".js-concept-status");
    if (cStatusBtn) {
      const id = Number(cStatusBtn.dataset.id);
      const status = cStatusBtn.dataset.status;
      await apiFetch(`/api/concepts/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      const item = state.data.concepts.find((c) => c.id === id);
      if (item) item.status = status;
      recomputeStatsLocal();
      renderKPIs();
      renderConcepts();
      showToast(`Concepto #${id}: ${status} ✓`);
      return;
    }

    // Toggle concept note
    const cNoteToggle = e.target.closest(".js-toggle-concept-note");
    if (cNoteToggle) {
      const id = Number(cNoteToggle.dataset.id);
      if (state.openConceptNotes.has(id)) state.openConceptNotes.delete(id);
      else state.openConceptNotes.add(id);
      renderConcepts();
      return;
    }

    // Save concept note
    const cNoteSave = e.target.closest(".js-save-concept-note");
    if (cNoteSave) {
      const id = Number(cNoteSave.dataset.id);
      const ta = document.querySelector(`.js-concept-note-input[data-id="${id}"]`);
      const notes = ta ? ta.value : "";
      await apiFetch(`/api/concepts/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes }),
      });
      const item = state.data.concepts.find((c) => c.id === id);
      if (item) item.notes = notes;
      showToast("Apunte de concepto guardado ✓");
      return;
    }

    // Study path interactions
    const railItem = e.target.closest(".rail-item, .js-select-lesson");
    if (railItem) {
      state.selectedLessonId = Number(railItem.dataset.lessonId);
      renderStudyPath();
      document.getElementById("study-reader")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const lessonStatusBtn = e.target.closest(".js-lesson-status");
    if (lessonStatusBtn) {
      const id = Number(lessonStatusBtn.dataset.id);
      const status = lessonStatusBtn.dataset.status;
      await apiFetch(`/api/study-path/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.status = status;
      recomputeStatsLocal();
      renderKPIs();
      renderStudyPath();
      showToast(`Lección #${id}: ${status} ✓`);
      return;
    }

    const completeNextBtn = e.target.closest(".js-complete-and-next");
    if (completeNextBtn) {
      const id = Number(completeNextBtn.dataset.id);
      const nextId = Number(completeNextBtn.dataset.next);
      await apiFetch(`/api/study-path/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "dominado" }),
      });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.status = "dominado";
      if (nextId > 0) {
        const nextItem = (state.data.study_path || []).find((l) => l.id === nextId);
        if (nextItem && nextItem.status === "pendiente") {
          await apiFetch(`/api/study-path/${nextId}`, {
            method: "PATCH",
            body: JSON.stringify({ status: "en_curso" }),
          });
          nextItem.status = "en_curso";
        }
        state.selectedLessonId = nextId;
        state.studyStage = "all";
        document.querySelectorAll("#study-stage-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.stage === "all"));
      }
      recomputeStatsLocal();
      renderKPIs();
      renderStudyPath();
      showToast(nextId > 0 ? `Lección #${id} dominada → avanzando a #${nextId} ✓` : "¡Ruta secuencial completada! 🏆");
      return;
    }

    const revealLessonBtn = e.target.closest(".js-reveal-lesson-answer");
    if (revealLessonBtn) {
      state.revealedLessonAnswers.add(Number(revealLessonBtn.dataset.id));
      renderStudyPath();
      return;
    }

    const saveLessonNoteBtn = e.target.closest(".js-save-lesson-note");
    if (saveLessonNoteBtn) {
      const id = Number(saveLessonNoteBtn.dataset.id);
      const ta = document.querySelector(`.js-lesson-note-input[data-id="${id}"]`);
      const notes = ta ? ta.value : "";
      await apiFetch(`/api/study-path/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes }),
      });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.notes = notes;
      showToast(`Apunte de Lección #${id} guardado ✓`);
      return;
    }

    const jumpConcept = e.target.closest(".js-jump-concept");
    if (jumpConcept) {
      const cid = Number(jumpConcept.dataset.conceptId);
      const concept = (state.data.concepts || []).find((c) => c.id === cid);
      state.conceptBlock = "all";
      state.conceptStatus = "all";
      state.conceptSearch = concept ? concept.title_md.split("(")[0].trim().slice(0, 22) : "";
      document.getElementById("concept-search").value = state.conceptSearch;
      document.querySelectorAll("#concept-block-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.block === "all"));
      document.querySelectorAll("#concept-status-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.status === "all"));
      renderConcepts();
      switchTab("concepts");
      return;
    }

    const jumpChange = e.target.closest(".js-jump-change");
    if (jumpChange) {
      switchTab("changes");
      return;
    }

    // Reveal masked defense in quiz mode
    const revealBtn = e.target.closest(".js-reveal-change");
    if (revealBtn) {
      state.revealedChanges.add(Number(revealBtn.dataset.id));
      renderChanges();
      return;
    }
  });

  document.body.addEventListener("change", async (e) => {
    // Toggle task checkbox
    if (e.target.classList.contains("js-task-check")) {
      const id = e.target.dataset.id;
      const completed = e.target.checked;
      await apiFetch(`/api/tasks/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed }),
      });
      const item = state.data.tasks.find((t) => t.id === id);
      if (item) item.completed = completed;
      recomputeStatsLocal();
      renderKPIs();
      renderChecklist();
      showToast(completed ? "Tarea marcada como completada ✓" : "Tarea marcada como pendiente");
      return;
    }

    // Toggle change mastered
    if (e.target.classList.contains("js-change-mastered")) {
      const id = Number(e.target.dataset.id);
      const mastered = e.target.checked;
      await apiFetch(`/api/changes/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ mastered }),
      });
      const item = state.data.changes.find((c) => c.id === id);
      if (item) item.mastered = mastered;
      recomputeStatsLocal();
      renderKPIs();
      renderChanges();
      showToast(mastered ? `Cambio #${id} listo para defender ✓` : `Cambio #${id} pendiente`);
    }
  });

  loadState();
});
