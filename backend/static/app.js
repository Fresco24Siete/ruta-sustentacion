const ICONS = {
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  file: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  book: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  target: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  layers: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  terminal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  mic: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
  link: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  x: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

const state = {
  data: null,
  activeTab: "studypath",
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

  s = s.replace(/\$\$([^$]+)\$\$/g, (_, m) => `<span class="math-expr">${formatLaTeX(m)}</span>`);
  s = s.replace(/\$([^$]+)\$/g, (_, m) => `<span class="math-expr">${formatLaTeX(m)}</span>`);

  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    if (url.includes("EISI_2026-05-30_14-31-33_pg1435.pdf")) {
      return `<a href="#pdf" class="file-chip js-open-eisi" title="Ver Plan Oficial EISI en el visor integrado">${ICONS.file}<span>${label}</span></a>`;
    }
    const cleanPath = url.replace(/^file:\/\//, "");
    return `<button type="button" class="file-chip js-copy-path" data-path="${cleanPath}" title="Clic para copiar ruta: ${cleanPath}">${ICONS.file}<span>${label}</span></button>`;
  });

  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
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
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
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
    showToast(`No se pudo guardar: ${err.message}`);
    throw err;
  }
}

async function loadState() {
  state.data = await apiFetch("/api/state");
  const lessons = state.data.study_path || [];
  if (lessons.length > 0) {
    const resumeTarget =
      lessons.find((l) => l.status === "en_curso") ||
      lessons.find((l) => l.status !== "dominado") ||
      lessons[0];
    state.selectedLessonId = resumeTarget.id;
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
  document.getElementById("kpi-oral-pct").textContent = `${oralPct}% respondidas`;

  document.getElementById("kpi-concepts-num").textContent = `${st.concepts_dominated} / ${st.concepts_total}`;
  document.getElementById("kpi-concepts-bar").style.width = `${conPct}%`;
  document.getElementById("kpi-concepts-pct").textContent = `${st.concepts_review} en repaso`;

  document.getElementById("kpi-changes-num").textContent = `${st.changes_mastered} / ${st.changes_total}`;
  document.getElementById("kpi-changes-bar").style.width = `${chgPct}%`;
  document.getElementById("kpi-changes-pct").textContent = `${chgPct}% listos para defensa`;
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
      const topicsTxt = (l.topics_to_study || []).map((tp) => `${tp.topic} ${tp.scope} ${tp.goal}`).join(" ");
      const stepsTxt = (l.protocol_steps || []).join(" ");
      const hay = `${l.stage_title} ${l.title} ${l.subtitle} ${l.why_it_matters} ${topicsTxt} ${stepsTxt} ${termsTxt} ${l.in_ava} ${l.jury_question} ${l.notes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (visible.length > 0 && !visible.some((l) => l.id === state.selectedLessonId)) {
    state.selectedLessonId = visible[0].id;
  }

  if (visible.length === 0) {
    railEl.innerHTML = `<p class="muted" style="padding:0.5rem">Ninguna lección coincide con la búsqueda.</p>`;
    readerEl.innerHTML = `<p class="muted">Limpia el filtro o prueba otro término (ej. <code>LTI</code>, <code>HMAC</code>, <code>AST</code>, <code>Hake</code>).</p>`;
    return;
  }

  const stages = new Map();
  for (const l of visible) {
    if (!stages.has(l.stage_num)) {
      stages.set(l.stage_num, { stageNum: l.stage_num, stageTitle: l.stage_title, items: [] });
    }
    stages.get(l.stage_num).items.push(l);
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
              const nodeContent = l.status === "dominado" ? ICONS.check : String(l.id).padStart(2, "0");
              const isActive = l.id === state.selectedLessonId;
              const totalTopics = (l.topics_to_study || []).length;
              const checkedCount = (l.checked_topics || []).length;
              return `
                <button type="button" class="rail-item status-${l.status} ${isActive ? "active" : ""}" data-lesson-id="${l.id}">
                  <span class="rail-node">${nodeContent}</span>
                  <span class="rail-text">
                    <span class="rail-title">${renderInlineMD(l.title)}</span>
                    <span class="rail-sub">${checkedCount}/${totalTopics} temas · ${l.est_minutes} min</span>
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
  const checkedSet = new Set(cur.checked_topics || []);
  const topicsList = cur.topics_to_study || [];

  const topicsHTML = topicsList
    .map((tp, idx) => {
      const done = checkedSet.has(idx);
      const scopeCls =
        tp.scope.includes("Protocolo") || tp.scope.includes("Teoría")
          ? "badge-blue"
          : tp.scope.includes("Proyecto")
          ? "badge-ok"
          : "badge-neutral";
      return `
      <label class="study-topic-row ${done ? "done" : ""}">
        <input type="checkbox" class="task-check js-study-topic-check" data-lesson-id="${cur.id}" data-topic-idx="${idx}" ${done ? "checked" : ""} />
        <div class="study-topic-body">
          <div class="study-topic-head">
            <span class="study-topic-name">${renderInlineMD(tp.topic)}</span>
            <span class="badge ${scopeCls}">${escapeHTML(tp.scope)}</span>
          </div>
          <div class="study-topic-goal">${renderInlineMD(tp.goal)}</div>
        </div>
      </label>
    `;
    })
    .join("");

  const stepsHTML = (cur.protocol_steps || [])
    .map((step) => `<li><div>${renderMultilineMD(step.replace(/^\d+\.\s+/, ""))}</div></li>`)
    .join("");

  const termsHTML = (cur.terms || [])
    .map(
      (t) => `
      <div class="term-item">
        <div class="term-name">${renderInlineMD(t.term)}</div>
        <div class="term-def">${renderInlineMD(t.definition)}</div>
      </div>
    `
    )
    .join("");

  const relatedBadges = [
    ...(cur.related_concepts || []).map(
      (cid) => `<button type="button" class="file-chip js-jump-concept" data-concept-id="${cid}">${ICONS.book}<span>Concepto #${cid}</span></button>`
    ),
    ...(cur.related_changes || []).map(
      (chid) => `<button type="button" class="file-chip js-jump-change" data-change-id="${chid}">${ICONS.layers}<span>Cambio #${chid}</span></button>`
    ),
  ].join(" ");

  readerEl.innerHTML = `
    <article class="lesson-article">
      <header class="lesson-header">
        <div class="lesson-title-wrap">
          <h2>${renderInlineMD(cur.title)}</h2>
          <p class="lesson-subtitle">${renderInlineMD(cur.subtitle)}</p>
          <div class="lesson-meta-line">
            <span>${escapeHTML(cur.stage_title)}</span>
            <span class="lesson-meta-sep" aria-hidden="true">/</span>
            <span>Lección ${cur.id} de ${lessons.length}</span>
            <span class="lesson-meta-sep" aria-hidden="true">/</span>
            <span>Lectura estimada: ${cur.est_minutes} min</span>
          </div>
        </div>
        <div class="segmented" role="group" aria-label="Estado de dominio">
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "pendiente" ? "active" : ""}" data-id="${cur.id}" data-status="pendiente">Pendiente</button>
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "en_curso" ? "active" : ""}" data-id="${cur.id}" data-status="en_curso">Estudiando</button>
          <button type="button" class="seg-btn js-lesson-status ${cur.status === "dominado" ? "active" : ""}" data-id="${cur.id}" data-status="dominado">Dominado</button>
        </div>
      </header>

      <div class="connection-strip">
        <div class="conn-pill">
          <span class="conn-label">${ICONS.arrowLeft} Viene de</span>
          <span class="conn-val">${renderInlineMD(cur.comes_from)}</span>
        </div>
        <div class="conn-arrow" aria-hidden="true">${ICONS.arrowRight}</div>
        <div class="conn-pill conn-next">
          <span class="conn-label">Conecta con ${ICONS.arrowRight}</span>
          <span class="conn-val">${renderInlineMD(cur.leads_to.replace(/^🎯\s*/, ""))}</span>
        </div>
      </div>

      <section class="lesson-section">
        <h3>${ICONS.target}<span>Por qué importa en la sustentación</span></h3>
        <p class="why-note">${renderInlineMD(cur.why_it_matters)}</p>
      </section>

      <section class="lesson-section">
        <div class="topics-header-row">
          <h3>${ICONS.check}<span>Temas exactos que debes estudiar en esta secuencia</span></h3>
          <span class="topics-progress-pill">${checkedSet.size} / ${topicsList.length} estudiados</span>
        </div>
        <div class="study-topics-list">${topicsHTML}</div>
      </section>

      <section class="lesson-section">
        <h3>${ICONS.layers}<span>Secuencia técnica y protocolo paso a paso</span></h3>
        <ol class="protocol-steps">${stepsHTML}</ol>
      </section>

      <section class="lesson-section">
        <h3>${ICONS.book}<span>Protocolos y términos clave</span></h3>
        <div class="terms-grid">${termsHTML}</div>
      </section>

      <section class="lesson-section">
        <h3>${ICONS.terminal}<span>Implementación real en AVA</span></h3>
        <div class="ava-anchor-body">${renderInlineMD(cur.in_ava)}</div>
        ${relatedBadges ? `<div class="related-row"><span class="muted" style="font-size:0.78rem">Referencias cruzadas:</span> ${relatedBadges}</div>` : ""}
      </section>

      <section class="jury-panel">
        <h3>${ICONS.mic}<span>Autocomprobación oral — Si el jurado pregunta</span></h3>
        <p class="jury-q">«${renderInlineMD(cur.jury_question)}»</p>
        ${
          answerShown
            ? `<div class="jury-a">
                <div class="jury-a-label">Respuesta modelo (30–60 s)</div>
                <p style="margin:0">${renderInlineMD(cur.jury_answer)}</p>
              </div>`
            : `<button type="button" class="btn btn-sm js-reveal-lesson-answer" data-id="${cur.id}">${ICONS.eye}<span>Revelar respuesta modelo</span></button>`
        }
      </section>

      <section class="bridge-panel">
        <div class="bridge-label">${ICONS.link}<span>Puente al tema siguiente</span></div>
        <p style="margin:0">${renderInlineMD(cur.bridge_text)}</p>
      </section>

      <div class="notes-box">
        <textarea rows="2" class="js-lesson-note-input" data-id="${cur.id}" placeholder="Escribe tus propias palabras, analogías o resumen de 30 segundos para esta lección...">${escapeHTML(cur.notes || "")}</textarea>
        <div class="notes-actions">
          <span>Apunte guardado en PostgreSQL local</span>
          <button type="button" class="btn btn-sm btn-primary js-save-lesson-note" data-id="${cur.id}">Guardar apunte</button>
        </div>
      </div>

      <footer class="lesson-nav-footer">
        <div>
          ${
            prevLesson
              ? `<button type="button" class="btn btn-ghost js-select-lesson" data-lesson-id="${prevLesson.id}">${ICONS.arrowLeft}<span>Lección ${prevLesson.id}</span></button>`
              : `<span></span>`
          }
        </div>
        <div class="lesson-nav-right">
          ${
            nextLesson
              ? `<button type="button" class="btn btn-ghost js-select-lesson" data-lesson-id="${nextLesson.id}"><span>Siguiente (${nextLesson.id})</span>${ICONS.arrowRight}</button>
                 <button type="button" class="btn btn-primary js-complete-and-next" data-id="${cur.id}" data-next="${nextLesson.id}">${ICONS.check}<span>Marcar dominada y seguir</span></button>`
              : `<button type="button" class="btn btn-primary js-complete-and-next" data-id="${cur.id}" data-next="0">${ICONS.check}<span>Completar ruta secuencial</span></button>`
          }
        </div>
      </footer>

      <div class="kbd-hint" aria-label="Atajos de teclado">
        <span><kbd>←</kbd> / <kbd>→</kbd> cambiar lección</span>
        <span><kbd>R</kbd> revelar respuesta del jurado</span>
      </div>
    </article>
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

  const pillsEl = document.getElementById("day-pills");
  let pillsHTML = `<button type="button" class="day-pill ${state.selectedDay === "all" ? "active" : ""}" data-day="all">Todos (${tasks.length})</button>`;
  for (const d of days) {
    const doneCount = d.items.filter((i) => i.completed).length;
    const allDone = d.items.length > 0 && doneCount === d.items.length;
    const label = d.dayNum === 11 ? "Extra" : `Día ${d.dayNum}`;
    pillsHTML += `
      <button type="button" class="day-pill ${String(state.selectedDay) === String(d.dayNum) ? "active" : ""} ${allDone ? "done" : ""}" data-day="${d.dayNum}">
        ${label} (${doneCount}/${d.items.length})
      </button>
    `;
  }
  pillsEl.innerHTML = pillsHTML;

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
            <span class="day-count">${doneCount} / ${d.items.length}</span>
            <button type="button" class="btn btn-sm js-toggle-day" data-day="${d.dayNum}" data-target="${!allDone}">
              ${allDone ? "Desmarcar día" : "Marcar día"}
            </button>
          </div>
        </div>
        <div class="tasks-list">
          ${visibleItems.map((t) => renderTaskRow(t)).join("")}
        </div>
      </article>
    `;
  }

  container.innerHTML = html || `<div class="surface-panel"><p class="muted">No hay tareas que coincidan con el filtro actual.</p></div>`;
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
            ${t.is_oral ? `<span class="badge badge-oral">${ICONS.mic}<span>Oral</span></span>` : ""}
            ${hasNotes ? `<span class="badge badge-note">Con apuntes</span>` : ""}
            <button type="button" class="btn btn-sm btn-ghost js-toggle-note" data-id="${t.id}">
              ${ICONS.edit}<span>${noteOpen ? "Ocultar" : "Apuntes"}</span>
            </button>
            ${t.is_custom ? `<button type="button" class="btn btn-sm btn-danger js-delete-task" data-id="${t.id}" aria-label="Eliminar tarea personalizada">${ICONS.x}</button>` : ""}
          </div>
        </div>
        ${t.details_md ? renderMultilineMD(t.details_md) : ""}
        <div class="notes-box ${noteOpen ? "" : "hidden"}" id="note-box-${t.id}">
          <textarea rows="3" class="js-task-note-input" data-id="${t.id}" placeholder="Escribe aquí tu resumen o tu respuesta de 90 segundos para el jurado...">${escapeHTML(t.notes || "")}</textarea>
          <div class="notes-actions">
            <span>Guardado en PostgreSQL local</span>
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
  el.innerHTML =
    filtered
      .map((c) => {
        const noteOpen = state.openConceptNotes.has(c.id) || Boolean(c.notes && c.notes.trim());
        return `
      <article class="concept-card status-${c.status}">
        <div>
          <h3>${renderInlineMD(c.title_md)}</h3>
          <div class="concept-meta">
            <span class="badge badge-neutral">${escapeHTML(c.block_code)}</span>
            <span>Concepto #${c.id}</span>
          </div>
          <div class="concept-body">${renderMultilineMD(c.body_md)}</div>
        </div>
        <div>
          <div class="notes-box ${noteOpen ? "" : "hidden"}" style="margin-top:0; margin-bottom:0.65rem">
            <textarea rows="2" class="js-concept-note-input" data-id="${c.id}" placeholder="Tus palabras clave para explicar este concepto...">${escapeHTML(c.notes || "")}</textarea>
            <div class="notes-actions">
              <span>Apunte personal</span>
              <button type="button" class="btn btn-sm btn-primary js-save-concept-note" data-id="${c.id}">Guardar</button>
            </div>
          </div>
          <div class="concept-footer">
            <div class="segmented">
              <button type="button" class="seg-btn js-concept-status ${c.status === "pendiente" ? "active" : ""}" data-id="${c.id}" data-status="pendiente">Pendiente</button>
              <button type="button" class="seg-btn js-concept-status ${c.status === "repasar" ? "active" : ""}" data-id="${c.id}" data-status="repasar">Repasar</button>
              <button type="button" class="seg-btn js-concept-status ${c.status === "dominado" ? "active" : ""}" data-id="${c.id}" data-status="dominado">Dominado</button>
            </div>
            <button type="button" class="btn btn-sm btn-ghost js-toggle-concept-note" data-id="${c.id}" aria-label="Apuntes del concepto">${ICONS.edit}</button>
          </div>
        </div>
      </article>
    `;
      })
      .join("") || `<div class="surface-panel"><p class="muted">Ningún concepto coincide con la búsqueda.</p></div>`;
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
          <h3>${ch.id}. ${renderInlineMD(ch.title_md)}</h3>
          <label class="checkbox-inline" style="margin:0; padding:0">
            <input type="checkbox" class="task-check js-change-mastered" data-id="${ch.id}" ${ch.mastered ? "checked" : ""} />
            <span style="font-size:0.83rem; font-weight:600">Sé defenderlo</span>
          </label>
        </div>

        <div class="change-cols">
          <div class="change-box">
            <div class="change-box-label">En el Plan Oficial EISI (pg1435)</div>
            <div>${renderMultilineMD(ch.plan_md)}</div>
          </div>
          <div class="change-box">
            <div class="change-box-label">En el Proyecto Real (AVA)</div>
            <div>${renderMultilineMD(ch.real_md)}</div>
          </div>
        </div>

        ${
          masked
            ? `<div class="defense-masked">
                <p style="margin:0 0 0.55rem; font-size:0.88rem"><strong>Responde primero en voz alta</strong> y luego compara tu argumento:</p>
                <button type="button" class="btn btn-primary btn-sm js-reveal-change" data-id="${ch.id}">${ICONS.eye}<span>Revelar argumento de defensa</span></button>
              </div>`
            : `<div class="defense-box">
                <div class="change-box-label" style="color:var(--accent)">Respuesta sugerida ante el jurado</div>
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
      const badgeCls = stLower.includes("parcial") || stLower.includes("pendiente") ? "badge-warn" : "badge-ok";
      return `
      <tr>
        <td>${renderInlineMD(a.phase)}</td>
        <td>${renderInlineMD(a.activity)}</td>
        <td style="white-space:nowrap; font-variant-numeric:tabular-nums">${renderInlineMD(a.weeks)}</td>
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
  state.activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const active = b.dataset.tab === tabName;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("ava-ruta-theme", theme);
  const lbl = document.getElementById("theme-label");
  if (lbl) lbl.textContent = theme === "dark" ? "Claro" : "Oscuro";
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("ava-ruta-theme") || "light";
  applyTheme(savedTheme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Keyboard shortcuts on Study Path (Left/Right lesson, R reveal jury answer)
  document.addEventListener("keydown", (e) => {
    if (state.activeTab !== "studypath") return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const lessons = (state.data && state.data.study_path) || [];
    if (!lessons.length) return;

    if (e.key === "ArrowRight") {
      if (state.selectedLessonId < lessons.length) {
        state.selectedLessonId += 1;
        renderStudyPath();
      }
    } else if (e.key === "ArrowLeft") {
      if (state.selectedLessonId > 1) {
        state.selectedLessonId -= 1;
        renderStudyPath();
      }
    } else if (e.key === "r" || e.key === "R") {
      state.revealedLessonAnswers.add(state.selectedLessonId);
      renderStudyPath();
    }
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
    showToast(`Continuando en Lección ${target.id}: ${target.title}`);
  });

  // Task filters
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
  document.getElementById("day-pills").addEventListener("click", (e) => {
    const btn = e.target.closest(".day-pill");
    if (!btn) return;
    state.selectedDay = btn.dataset.day;
    renderChecklist();
  });

  // New task form
  const newForm = document.getElementById("new-task-form");
  document.getElementById("open-new-task").addEventListener("click", () => newForm.classList.toggle("hidden"));
  document.getElementById("cancel-new-task").addEventListener("click", () => newForm.classList.add("hidden"));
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
    showToast("Tarea guardada en PostgreSQL");
    await loadState();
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

  // PDF jumps
  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("pdf-iframe").src = `/files/eisi.pdf#page=${btn.dataset.page}`;
    });
  });

  // Global delegated clicks
  document.body.addEventListener("click", async (e) => {
    const copyChip = e.target.closest(".js-copy-path");
    if (copyChip) {
      const p = copyChip.dataset.path;
      navigator.clipboard?.writeText(p);
      showToast(`Ruta copiada: ${p}`);
      return;
    }

    if (e.target.closest(".js-open-eisi")) {
      e.preventDefault();
      switchTab("pdf");
      return;
    }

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
      await apiFetch(`/api/study-path/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.status = status;
      recomputeStatsLocal();
      renderKPIs();
      renderStudyPath();
      showToast(`Lección ${id}: ${status}`);
      return;
    }

    const completeNextBtn = e.target.closest(".js-complete-and-next");
    if (completeNextBtn) {
      const id = Number(completeNextBtn.dataset.id);
      const nextId = Number(completeNextBtn.dataset.next);
      await apiFetch(`/api/study-path/${id}`, { method: "PATCH", body: JSON.stringify({ status: "dominado" }) });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.status = "dominado";
      if (nextId > 0) {
        const nextItem = (state.data.study_path || []).find((l) => l.id === nextId);
        if (nextItem && nextItem.status === "pendiente") {
          await apiFetch(`/api/study-path/${nextId}`, { method: "PATCH", body: JSON.stringify({ status: "en_curso" }) });
          nextItem.status = "en_curso";
        }
        state.selectedLessonId = nextId;
        state.studyStage = "all";
        document.querySelectorAll("#study-stage-group .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.stage === "all"));
      }
      recomputeStatsLocal();
      renderKPIs();
      renderStudyPath();
      showToast(nextId > 0 ? `Lección ${id} dominada. Continuando con ${nextId}` : "Ruta secuencial completada");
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
      await apiFetch(`/api/study-path/${id}`, { method: "PATCH", body: JSON.stringify({ notes }) });
      const item = (state.data.study_path || []).find((l) => l.id === id);
      if (item) item.notes = notes;
      showToast(`Apunte de lección ${id} guardado`);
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

    if (e.target.closest(".js-jump-change")) {
      switchTab("changes");
      return;
    }

    const noteBtn = e.target.closest(".js-toggle-note");
    if (noteBtn) {
      const id = noteBtn.dataset.id;
      if (state.openTaskNotes.has(id)) state.openTaskNotes.delete(id);
      else state.openTaskNotes.add(id);
      renderChecklist();
      return;
    }

    const saveNoteBtn = e.target.closest(".js-save-task-note");
    if (saveNoteBtn) {
      const id = saveNoteBtn.dataset.id;
      const ta = document.querySelector(`.js-task-note-input[data-id="${id}"]`);
      const notes = ta ? ta.value : "";
      await apiFetch(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify({ notes }) });
      const item = state.data.tasks.find((t) => t.id === id);
      if (item) item.notes = notes;
      showToast("Apunte guardado en PostgreSQL");
      renderChecklist();
      return;
    }

    const delBtn = e.target.closest(".js-delete-task");
    if (delBtn) {
      await apiFetch(`/api/tasks/${delBtn.dataset.id}`, { method: "DELETE" });
      showToast("Tarea eliminada");
      await loadState();
      return;
    }

    const dayBatchBtn = e.target.closest(".js-toggle-day");
    if (dayBatchBtn) {
      const day_num = Number(dayBatchBtn.dataset.day);
      const completed = dayBatchBtn.dataset.target === "true";
      await apiFetch("/api/days/batch", { method: "POST", body: JSON.stringify({ day_num, completed }) });
      state.data.tasks.forEach((t) => {
        if (t.day_num === day_num) t.completed = completed;
      });
      renderAll();
      showToast(`Día ${day_num} actualizado`);
      return;
    }

    const cStatusBtn = e.target.closest(".js-concept-status");
    if (cStatusBtn) {
      const id = Number(cStatusBtn.dataset.id);
      const status = cStatusBtn.dataset.status;
      await apiFetch(`/api/concepts/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      const item = state.data.concepts.find((c) => c.id === id);
      if (item) item.status = status;
      recomputeStatsLocal();
      renderKPIs();
      renderConcepts();
      showToast(`Concepto #${id}: ${status}`);
      return;
    }

    const cNoteToggle = e.target.closest(".js-toggle-concept-note");
    if (cNoteToggle) {
      const id = Number(cNoteToggle.dataset.id);
      if (state.openConceptNotes.has(id)) state.openConceptNotes.delete(id);
      else state.openConceptNotes.add(id);
      renderConcepts();
      return;
    }

    const cNoteSave = e.target.closest(".js-save-concept-note");
    if (cNoteSave) {
      const id = Number(cNoteSave.dataset.id);
      const ta = document.querySelector(`.js-concept-note-input[data-id="${id}"]`);
      const notes = ta ? ta.value : "";
      await apiFetch(`/api/concepts/${id}`, { method: "PATCH", body: JSON.stringify({ notes }) });
      const item = state.data.concepts.find((c) => c.id === id);
      if (item) item.notes = notes;
      showToast("Apunte de concepto guardado");
      return;
    }

    const revealBtn = e.target.closest(".js-reveal-change");
    if (revealBtn) {
      state.revealedChanges.add(Number(revealBtn.dataset.id));
      renderChanges();
    }
  });

  document.body.addEventListener("change", async (e) => {
    if (e.target.classList.contains("js-study-topic-check")) {
      const lessonId = Number(e.target.dataset.lessonId);
      const topicIdx = Number(e.target.dataset.topicIdx);
      const item = (state.data.study_path || []).find((l) => l.id === lessonId);
      if (!item) return;
      const set = new Set(item.checked_topics || []);
      if (e.target.checked) set.add(topicIdx);
      else set.delete(topicIdx);
      const updated = Array.from(set).sort((a, b) => a - b);
      const total = (item.topics_to_study || []).length;
      const payload = { checked_topics: updated };
      if (updated.length > 0 && item.status === "pendiente") {
        payload.status = "en_curso";
        item.status = "en_curso";
      } else if (total > 0 && updated.length === total && item.status !== "dominado") {
        payload.status = "dominado";
        item.status = "dominado";
      }
      await apiFetch(`/api/study-path/${lessonId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      item.checked_topics = updated;
      recomputeStatsLocal();
      renderKPIs();
      renderStudyPath();
      showToast(
        updated.length === total
          ? `Todos los temas de la Lección ${lessonId} estudiados (dominada)`
          : `Tema actualizado (${updated.length}/${total})`
      );
      return;
    }

    if (e.target.classList.contains("js-task-check")) {
      const id = e.target.dataset.id;
      const completed = e.target.checked;
      await apiFetch(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify({ completed }) });
      const item = state.data.tasks.find((t) => t.id === id);
      if (item) item.completed = completed;
      recomputeStatsLocal();
      renderKPIs();
      renderChecklist();
      showToast(completed ? "Tarea completada" : "Tarea marcada como pendiente");
      return;
    }

    if (e.target.classList.contains("js-change-mastered")) {
      const id = Number(e.target.dataset.id);
      const mastered = e.target.checked;
      await apiFetch(`/api/changes/${id}`, { method: "PATCH", body: JSON.stringify({ mastered }) });
      const item = state.data.changes.find((c) => c.id === id);
      if (item) item.mastered = mastered;
      recomputeStatsLocal();
      renderKPIs();
      renderChanges();
      showToast(mastered ? `Cambio #${id} marcado como dominado` : `Cambio #${id} pendiente`);
    }
  });

  loadState();
});
