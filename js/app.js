(function () {
  "use strict";

  const STORAGE_KEY = "fde_academy_state_v1";

  const DEFAULT_STATE = {
    completedModules: {}, // { moduleId: true }
    quizAnswers: {},      // { courseId: { questionId: optionIndex } }
    quizSubmitted: {},    // { courseId: true }
    caseAnswers: {
      f1: {},             // { scenarioId: roleName }
      f2: {},             // { stepId: optionIndex }
      f3: {}              // { actId: optionIndex }
    },
    caseSubmitted: {},    // { courseId: true }
    toolStatus: {}        // { toolId: "todo" | "learning" | "mastered" }
  };

  let state = loadState();
  let currentView = "dashboard";
  let currentSubtab = { f1: "theory", f2: "theory", f3: "theory" };
  let toolSearch = "";
  let toolCategory = "Toutes";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        completedModules: parsed.completedModules || {},
        quizAnswers: parsed.quizAnswers || {},
        quizSubmitted: parsed.quizSubmitted || {},
        caseAnswers: {
          f1: (parsed.caseAnswers && parsed.caseAnswers.f1) || {},
          f2: (parsed.caseAnswers && parsed.caseAnswers.f2) || {},
          f3: (parsed.caseAnswers && parsed.caseAnswers.f3) || {}
        },
        caseSubmitted: parsed.caseSubmitted || {},
        toolStatus: parsed.toolStatus || {}
      };
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast("Impossible d'enregistrer dans localStorage.");
    }
    updateSidebarMetrics();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  // ---- Metrics Calculation ----
  function getCourseStats(course) {
    const totalModules = course.modules.length;
    const doneModules = course.modules.filter((m) => state.completedModules[m.id]).length;

    const totalQuestions = course.quiz.length;
    const qAnswers = state.quizAnswers[course.id] || {};
    const quizDone = Boolean(state.quizSubmitted[course.id]);
    let quizCorrect = 0;
    if (quizDone) {
      course.quiz.forEach((q) => {
        if (qAnswers[q.id] === q.answer) quizCorrect += 1;
      });
    }

    const caseDone = Boolean(state.caseSubmitted[course.id]);
    const caseScore = getCaseScore(course);

    // Weighted progress: 60% modules, 20% quiz submitted, 20% case submitted
    const modWeight = totalModules ? (doneModules / totalModules) * 60 : 0;
    const quizWeight = quizDone ? 20 : 0;
    const caseWeight = caseDone ? 20 : 0;
    const pct = Math.round(modWeight + quizWeight + caseWeight);

    return {
      totalModules,
      doneModules,
      totalQuestions,
      quizDone,
      quizCorrect,
      quizPct: quizDone && totalQuestions ? Math.round((quizCorrect / totalQuestions) * 100) : null,
      caseDone,
      caseScore,
      pct
    };
  }

  function getCaseScore(course) {
    if (!state.caseSubmitted[course.id]) return null;
    const ans = state.caseAnswers[course.id] || {};
    if (course.caseStudy.type === "role_matrix") {
      const total = course.caseStudy.scenarios.length;
      const ok = course.caseStudy.scenarios.filter((s) => ans[s.id] === s.expected).length;
      return { ok, total };
    }
    if (course.caseStudy.type === "causal_audit") {
      const total = course.caseStudy.steps.length;
      const ok = course.caseStudy.steps.filter((s) => ans[s.id] === s.expected).length;
      return { ok, total };
    }
    if (course.caseStudy.type === "capstone") {
      const total = course.caseStudy.acts.length;
      const ok = course.caseStudy.acts.filter((a) => ans[a.id] === a.expected).length;
      return { ok, total };
    }
    return null;
  }

  function getGlobalStats() {
    const courses = window.FDE_DATA.courses;
    const statsByCourse = {};
    let totalModules = 0;
    let doneModules = 0;
    let quizScores = [];
    let sumCoursePct = 0;

    courses.forEach((c) => {
      const st = getCourseStats(c);
      statsByCourse[c.id] = st;
      totalModules += st.totalModules;
      doneModules += st.doneModules;
      sumCoursePct += st.pct;
      if (st.quizPct !== null) quizScores.push(st.quizPct);
    });

    const totalTools = window.FDE_DATA.tools.length;
    const masteredTools = window.FDE_DATA.tools.filter((t) => state.toolStatus[t.id] === "mastered").length;
    const learningTools = window.FDE_DATA.tools.filter((t) => state.toolStatus[t.id] === "learning").length;

    const avgCoursePct = sumCoursePct / courses.length;
    const toolsPct = (masteredTools / totalTools) * 100;
    const overallPct = Math.round(avgCoursePct * 0.8 + toolsPct * 0.2);

    const avgQuiz = quizScores.length
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : null;

    let maturity = "Observateur";
    if (overallPct >= 85 && statsByCourse.f3.pct >= 80) maturity = "Prêt pour le terrain Sénior";
    else if (overallPct >= 60) maturity = "FDE Autonome";
    else if (overallPct >= 35) maturity = "FDE Opérationnel";
    else if (overallPct >= 15) maturity = "Apprenti FDE";

    return {
      overallPct,
      totalModules,
      doneModules,
      avgQuiz,
      totalTools,
      masteredTools,
      learningTools,
      maturity,
      statsByCourse
    };
  }

  function updateSidebarMetrics() {
    const g = getGlobalStats();
    document.getElementById("sidebar-maturity").textContent = g.maturity;
    document.getElementById("sidebar-progress-fill").style.width = g.overallPct + "%";
    ["f1", "f2", "f3"].forEach((id) => {
      const el = document.getElementById("nav-pct-" + id);
      if (el) el.textContent = g.statsByCourse[id].pct + "%";
    });
  }

  // ---- Navigation ----
  function switchView(viewId) {
    currentView = viewId;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewId);
    });
    document.getElementById("sidebar").classList.remove("open");
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function render() {
    const titleEl = document.getElementById("view-title");
    const subEl = document.getElementById("view-subtitle");
    const container = document.getElementById("view-container");

    if (currentView === "dashboard") {
      titleEl.textContent = "Tableau de bord";
      subEl.textContent = "Suivi de progression, validation des acquis et maîtrise des 22 outils terrain.";
      container.innerHTML = renderDashboard();
      bindDashboardEvents();
    } else if (currentView === "tools") {
      titleEl.textContent = "Catalogue d'outils FDE";
      subEl.textContent = "22 outils terrain classés par domaine, usage réel et pièges à éviter.";
      container.innerHTML = renderToolsView();
      bindToolsEvents();
    } else {
      const course = window.FDE_DATA.courses.find((c) => c.id === currentView);
      if (!course) return;
      titleEl.textContent = course.code + " — " + course.title;
      subEl.textContent = course.subtitle;
      container.innerHTML = renderCourseView(course);
      bindCourseEvents(course);
    }
    updateSidebarMetrics();
  }

  // ---- Dashboard View ----
  function renderDashboard() {
    const g = getGlobalStats();
    const courses = window.FDE_DATA.courses;

    const courseRowsHtml = courses
      .map((c) => {
        const st = g.statsByCourse[c.id];
        const quizBadge = st.quizDone
          ? `<span class="badge ${st.quizPct >= 80 ? "badge-success" : "badge-warning"}">QCM : ${st.quizCorrect}/${st.totalQuestions} (${st.quizPct}%)</span>`
          : `<span class="badge badge-neutral">QCM : non validé</span>`;
        const caseBadge = st.caseDone
          ? `<span class="badge ${st.caseScore.ok === st.caseScore.total ? "badge-success" : "badge-warning"}">Cas pratique : ${st.caseScore.ok}/${st.caseScore.total}</span>`
          : `<span class="badge badge-neutral">Cas pratique : à faire</span>`;

        return `
          <div class="course-progress-row">
            <div class="course-progress-top">
              <div>
                <strong>${c.code} — ${c.title}</strong>
                <div class="card-meta">${c.duration} · Modules : ${st.doneModules}/${st.totalModules}</div>
              </div>
              <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                ${quizBadge}
                ${caseBadge}
                <button class="btn btn-primary btn-sm" data-goto="${c.id}">Ouvrir</button>
              </div>
            </div>
            <div class="progress-bar">
              <div class="progress-fill ${st.pct === 100 ? "success" : ""}" style="width:${st.pct}%;"></div>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Progression globale</div>
          <div class="kpi-value">${g.overallPct}%</div>
          <div class="kpi-sub">Niveau : <strong>${g.maturity}</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Modules validés</div>
          <div class="kpi-value">${g.doneModules}/${g.totalModules}</div>
          <div class="kpi-sub">Cours théoriques complétés</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Score moyen QCM</div>
          <div class="kpi-value">${g.avgQuiz !== null ? g.avgQuiz + "%" : "—"}</div>
          <div class="kpi-sub">Sur les QCM soumis</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Outils maîtrisés</div>
          <div class="kpi-value">${g.masteredTools}/${g.totalTools}</div>
          <div class="kpi-sub">${g.learningTools} en cours d'acquisition</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Avancement par formation</div>
            <div class="card-meta">Chaque formation combine cours théoriques (60 %), QCM commenté (20 %) et cas pratique (20 %).</div>
          </div>
        </div>
        ${courseRowsHtml}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rappel de la méthode FDE</div>
            <div class="card-meta">Deux réalités qui cadrent ce parcours</div>
          </div>
        </div>
        <p style="font-size:0.92rem; margin-bottom:10px;">
          1. <strong>Aucune formation théorique ne fabrique un FDE sénior</strong> : la Formation 3 vous amène à l'autonomie sur un déploiement simulé en milieu dégradé ; la séniorité s'acquiert ensuite sur le terrain (Phase B : 4 preuves observables).
        </p>
        <p style="font-size:0.92rem;">
          2. <strong>Persistance locale</strong> : votre progression est sauvegardée automatiquement dans votre navigateur (<code>localStorage</code>). Utilisez « Exporter JSON » pour sauvegarder ou transférer votre suivi.
        </p>
      </div>
    `;
  }

  function bindDashboardEvents() {
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });
  }

  // ---- Course View ----
  function renderCourseView(course) {
    const activeTab = currentSubtab[course.id] || "theory";
    const st = getCourseStats(course);

    let tabContent = "";
    if (activeTab === "theory") tabContent = renderTheoryTab(course);
    else if (activeTab === "quiz") tabContent = renderQuizTab(course);
    else tabContent = renderCaseTab(course);

    return `
      <div class="course-banner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <strong>${course.code} : ${course.title}</strong>
          <span class="badge ${st.pct === 100 ? "badge-success" : "badge-accent"}">Progression : ${st.pct}%</span>
        </div>
        <div class="course-meta-row">
          <span><strong>Durée :</strong> ${course.duration}</span>
          <span><strong>Public :</strong> ${course.audience}</span>
          <span><strong>Prérequis :</strong> ${course.prerequisite}</span>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab ${activeTab === "theory" ? "active" : ""}" data-subtab="theory">
          Cours théorique (${st.doneModules}/${st.totalModules})
        </button>
        <button class="subtab ${activeTab === "quiz" ? "active" : ""}" data-subtab="quiz">
          QCM de vérification ${st.quizDone ? "(" + st.quizCorrect + "/" + st.totalQuestions + ")" : ""}
        </button>
        <button class="subtab ${activeTab === "case" ? "active" : ""}" data-subtab="case">
          Cas pratique ${st.caseDone ? "(Validé)" : ""}
        </button>
      </div>

      ${tabContent}
    `;
  }

  function renderCoupledLoopSvg() {
    return `
      <div class="diagram-box">
        <strong style="display:block; margin-bottom:10px; font-size:0.95rem;">Schéma de la boucle couplée FDE</strong>
        <svg viewBox="0 0 880 180" width="100%" height="auto" role="img" aria-label="Boucle couplée du rôle FDE">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"></path>
            </marker>
            <marker id="arrow-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"></path>
            </marker>
          </defs>
          <!-- Nodes -->
          <rect x="10" y="30" width="145" height="66" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"></rect>
          <text x="82" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1. Problème flou</text>
          <text x="82" y="76" text-anchor="middle" font-size="10.5" fill="#475569">Observation opérateur</text>

          <rect x="188" y="30" width="145" height="66" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"></rect>
          <text x="260" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2. Wedge étroit</text>
          <text x="260" y="76" text-anchor="middle" font-size="10.5" fill="#475569">Baseline &amp; seuil Go</text>

          <rect x="366" y="30" width="145" height="66" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"></rect>
          <text x="438" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">3. Intégration</text>
          <text x="438" y="76" text-anchor="middle" font-size="10.5" fill="#475569">SSO, droits, données</text>

          <rect x="544" y="30" width="145" height="66" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"></rect>
          <text x="616" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">4. Prod &amp; Mesure</text>
          <text x="616" y="76" text-anchor="middle" font-size="10.5" fill="#475569">Adoption &amp; kill switch</text>

          <rect x="722" y="30" width="148" height="66" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"></rect>
          <text x="796" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">5. Retour Core</text>
          <text x="796" y="76" text-anchor="middle" font-size="10.5" fill="#15803d">Produit vs custom</text>

          <!-- Forward arrows -->
          <line x1="155" y1="63" x2="184" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="333" y1="63" x2="362" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="511" y1="63" x2="540" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="689" y1="63" x2="718" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>

          <!-- Feedback loops -->
          <path d="M 438 96 L 438 135 L 260 135 L 260 100" fill="none" stroke="#b45309" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arrow-back)"></path>
          <text x="349" y="150" text-anchor="middle" font-size="10.5" fill="#b45309">Contrainte droits/sécu -> Redécoupage du Wedge</text>

          <path d="M 796 96 L 796 164 L 82 164 L 82 100" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3" marker-end="url(#arrow)"></path>
          <text x="616" y="158" text-anchor="middle" font-size="10.5" fill="#475569">Capitalisation plateforme -> Prochain déploiement accéléré</text>
        </svg>
        <div class="diagram-caption">Chaque étape conditionne la suivante et peut imposer un retour arrière maîtrisé.</div>
      </div>
    `;
  }

  function renderTheoryTab(course) {
    let html = course.hasDiagram ? renderCoupledLoopSvg() : "";

    html += course.modules
      .map((m) => {
        const done = Boolean(state.completedModules[m.id]);
        const paras = (m.paragraphs || []).map((p) => `<p>${p}</p>`).join("");
        const bullets = m.bullets
          ? `<ul>${m.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
          : "";
        let tableHtml = "";
        if (m.table) {
          const ths = m.table.headers.map((h) => `<th>${h}</th>`).join("");
          const trs = m.table.rows
            .map((row) => `<tr>${row.map((cell, idx) => `<td>${idx === 0 ? "<strong>" + cell + "</strong>" : cell}</td>`).join("")}</tr>`)
            .join("");
          tableHtml = `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        const callout = m.callout ? `<div class="callout">${m.callout}</div>` : "";

        return `
          <article class="module-card ${done ? "completed" : ""}">
            <div class="module-header">
              <div class="module-title-wrap">
                <span class="module-code">${m.code}</span>
                <strong>${m.title}</strong>
              </div>
              <button class="btn btn-sm ${done ? "btn-success" : "btn-secondary"}" data-toggle-module="${m.id}">
                ${done ? "Validé" : "Marquer comme lu"}
              </button>
            </div>
            <div class="module-body">
              ${paras}
              ${tableHtml}
              ${bullets}
              ${callout}
            </div>
          </article>
        `;
      })
      .join("");

    return html;
  }

  function renderQuizTab(course) {
    const answers = state.quizAnswers[course.id] || {};
    const submitted = Boolean(state.quizSubmitted[course.id]);

    const qHtml = course.quiz
      .map((q, idx) => {
        const selected = answers[q.id];
        const optsHtml = q.options
          .map((opt, oIdx) => {
            let cls = "quiz-option";
            if (submitted) {
              if (oIdx === q.answer) cls += " correct";
              else if (selected === oIdx && oIdx !== q.answer) cls += " wrong";
            }
            return `
              <label class="${cls}">
                <input type="radio" name="${q.id}" value="${oIdx}" ${selected === oIdx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                <span>${opt}</span>
              </label>
            `;
          })
          .join("");

        let feedback = "";
        if (submitted) {
          const isOk = selected === q.answer;
          feedback = `
            <div class="quiz-feedback ${isOk ? "correct" : "wrong"}">
              <strong>${isOk ? "Bonne réponse." : "Réponse attendue : " + q.options[q.answer]}</strong><br>
              ${q.explanation}
            </div>
          `;
        }

        return `
          <div class="quiz-question">
            <div class="quiz-q-title">Question ${idx + 1}. ${q.question}</div>
            <div class="quiz-options">${optsHtml}</div>
            ${feedback}
          </div>
        `;
      })
      .join("");

    let footer = "";
    if (submitted) {
      const st = getCourseStats(course);
      footer = `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong>Score obtenu : ${st.quizCorrect}/${st.totalQuestions} (${st.quizPct}%)</strong>
            <div class="card-meta">${st.quizPct >= 80 ? "Seuil de maîtrise atteint." : "Relisez les explications puis retentez le QCM."}</div>
          </div>
          <button class="btn btn-secondary" id="btn-retry-quiz">Refaire le QCM</button>
        </div>
      `;
    } else {
      footer = `
        <div style="display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="btn-submit-quiz">Valider mes réponses</button>
        </div>
      `;
    }

    return qHtml + footer;
  }

  function renderCaseTab(course) {
    const cs = course.caseStudy;
    const ans = state.caseAnswers[course.id] || {};
    const submitted = Boolean(state.caseSubmitted[course.id]);

    let body = `<div class="card"><div class="card-title">${cs.title}</div><p style="margin-top:8px; font-size:0.92rem; color:var(--text-muted);">${cs.intro}</p></div>`;

    if (cs.type === "role_matrix") {
      body += cs.scenarios
        .map((s, idx) => {
          const chosen = ans[s.id];
          const pills = cs.roles
            .map(
              (r) => `<button type="button" class="choice-pill ${chosen === r ? "selected" : ""}" data-case-key="${s.id}" data-case-val="${r}" ${submitted ? "disabled" : ""}>${r}</button>`
            )
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === s.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Arbitrage correct (" + s.expected + ")." : "Rôle attendu : " + s.expected + "."}</strong> ${s.rationale}</div>`;
          }
          return `
            <div class="case-scenario">
              <strong>Scénario ${idx + 1}</strong>
              <p style="margin-top:6px; font-size:0.92rem;">${s.text}</p>
              <div class="case-choices">${pills}</div>
              ${fb}
            </div>
          `;
        })
        .join("");
    } else if (cs.type === "causal_audit") {
      body += cs.steps
        .map((st) => {
          const chosen = ans[st.id];
          const opts = st.options
            .map((opt, idx) => {
              let cls = "quiz-option";
              if (submitted) {
                if (idx === st.expected) cls += " correct";
                else if (chosen === idx && idx !== st.expected) cls += " wrong";
              }
              return `
                <label class="${cls}">
                  <input type="radio" name="case_${st.id}" value="${idx}" ${chosen === idx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                  <span>${opt}</span>
                </label>
              `;
            })
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === st.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Analyse correcte." : "Arbitrage attendu :"}</strong> ${st.explanation}</div>`;
          }
          return `
            <div class="case-scenario">
              <div class="quiz-q-title">${st.prompt}</div>
              <div class="quiz-options">${opts}</div>
              ${fb}
            </div>
          `;
        })
        .join("");
    } else if (cs.type === "capstone") {
      body += cs.acts
        .map((act) => {
          const chosen = ans[act.id];
          const opts = act.options
            .map((opt, idx) => {
              let cls = "quiz-option";
              if (submitted) {
                if (idx === act.expected) cls += " correct";
                else if (chosen === idx && idx !== act.expected) cls += " wrong";
              }
              return `
                <label class="${cls}">
                  <input type="radio" name="case_${act.id}" value="${idx}" ${chosen === idx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                  <span>${opt}</span>
                </label>
              `;
            })
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === act.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Décision solide." : "Arbitrage FDE attendu :"}</strong> ${act.explanation}</div>`;
          }
          return `
            <div class="case-scenario">
              <span class="badge badge-accent" style="margin-bottom:8px;">${act.day}</span>
              <p style="font-size:0.93rem; margin-bottom:12px;">${act.situation}</p>
              <div class="quiz-options">${opts}</div>
              ${fb}
            </div>
          `;
        })
        .join("");
    }

    if (submitted) {
      const sc = getCaseScore(course);
      body += `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong>Bilan du cas pratique : ${sc.ok}/${sc.total} arbitrages alignés</strong>
            <div class="card-meta">Ce cas pratique est comptabilisé dans votre progression.</div>
          </div>
          <button class="btn btn-secondary" id="btn-retry-case">Recommencer le cas pratique</button>
        </div>
      `;
    } else {
      body += `
        <div style="display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="btn-submit-case">Valider mes arbitrages</button>
        </div>
      `;
    }

    return body;
  }

  function bindCourseEvents(course) {
    document.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSubtab[course.id] = btn.dataset.subtab;
        render();
      });
    });

    document.querySelectorAll("[data-toggle-module]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mId = btn.dataset.toggleModule;
        state.completedModules[mId] = !state.completedModules[mId];
        saveState();
        render();
      });
    });

    // Quiz bindings
    course.quiz.forEach((q) => {
      document.querySelectorAll(`input[name="${q.id}"]`).forEach((input) => {
        input.addEventListener("change", (e) => {
          if (!state.quizAnswers[course.id]) state.quizAnswers[course.id] = {};
          state.quizAnswers[course.id][q.id] = Number(e.target.value);
          saveState();
        });
      });
    });

    const btnSubmitQuiz = document.getElementById("btn-submit-quiz");
    if (btnSubmitQuiz) {
      btnSubmitQuiz.addEventListener("click", () => {
        const answers = state.quizAnswers[course.id] || {};
        if (Object.keys(answers).length < course.quiz.length) {
          showToast("Répondez à toutes les questions avant de valider.");
          return;
        }
        state.quizSubmitted[course.id] = true;
        saveState();
        render();
      });
    }

    const btnRetryQuiz = document.getElementById("btn-retry-quiz");
    if (btnRetryQuiz) {
      btnRetryQuiz.addEventListener("click", () => {
        state.quizAnswers[course.id] = {};
        state.quizSubmitted[course.id] = false;
        saveState();
        render();
      });
    }

    // Case study bindings
    document.querySelectorAll("[data-case-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.caseAnswers[course.id]) state.caseAnswers[course.id] = {};
        state.caseAnswers[course.id][btn.dataset.caseKey] = btn.dataset.caseVal;
        saveState();
        render();
      });
    });

    if (course.caseStudy.type === "causal_audit") {
      course.caseStudy.steps.forEach((st) => {
        document.querySelectorAll(`input[name="case_${st.id}"]`).forEach((inp) => {
          inp.addEventListener("change", (e) => {
            state.caseAnswers[course.id][st.id] = Number(e.target.value);
            saveState();
          });
        });
      });
    }

    if (course.caseStudy.type === "capstone") {
      course.caseStudy.acts.forEach((act) => {
        document.querySelectorAll(`input[name="case_${act.id}"]`).forEach((inp) => {
          inp.addEventListener("change", (e) => {
            state.caseAnswers[course.id][act.id] = Number(e.target.value);
            saveState();
          });
        });
      });
    }

    const btnSubmitCase = document.getElementById("btn-submit-case");
    if (btnSubmitCase) {
      btnSubmitCase.addEventListener("click", () => {
        const ans = state.caseAnswers[course.id] || {};
        const needed =
          course.caseStudy.type === "role_matrix"
            ? course.caseStudy.scenarios.length
            : course.caseStudy.type === "causal_audit"
              ? course.caseStudy.steps.length
              : course.caseStudy.acts.length;

        if (Object.keys(ans).length < needed) {
          showToast("Complétez tous les arbitrages avant de valider.");
          return;
        }
        state.caseSubmitted[course.id] = true;
        saveState();
        render();
      });
    }

    const btnRetryCase = document.getElementById("btn-retry-case");
    if (btnRetryCase) {
      btnRetryCase.addEventListener("click", () => {
        state.caseAnswers[course.id] = {};
        state.caseSubmitted[course.id] = false;
        saveState();
        render();
      });
    }
  }

  // ---- Tools View ----
  function renderToolsView() {
    const tools = window.FDE_DATA.tools;
    const categories = ["Toutes", ...new Set(tools.map((t) => t.category))];
    const q = toolSearch.trim().toLowerCase();

    const filtered = tools.filter((t) => {
      const matchCat = toolCategory === "Toutes" || t.category === toolCategory;
      const matchText =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.pitfall.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    const catPills = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${toolCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
      )
      .join("");

    const cards = filtered
      .map((t) => {
        const st = state.toolStatus[t.id] || "todo";
        return `
          <div class="tool-card">
            <div class="tool-card-top">
              <div class="tool-name">${t.name}</div>
              <span class="badge badge-neutral">${t.category}</span>
            </div>
            <div class="tool-desc">${t.role}</div>
            <div class="tool-meta">
              <strong>Quand l'utiliser :</strong> ${t.when}<br>
              <strong>Piège à éviter :</strong> ${t.pitfall}
            </div>
            <div class="tool-status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" data-tool="${t.id}" data-status="todo">À découvrir</button>
              <button class="status-btn ${st === "learning" ? "active-learning" : ""}" data-tool="${t.id}" data-status="learning">En cours</button>
              <button class="status-btn ${st === "mastered" ? "active-mastered" : ""}" data-tool="${t.id}" data-status="mastered">Maîtrisé</button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="tools-controls">
        <input type="search" id="tool-search-input" class="search-input" placeholder="Rechercher un outil, un usage ou un piège (ex. SSO, eval, DuckDB)..." value="${toolSearch.replace(/"/g, "&quot;")}">
      </div>
      <div class="category-pills">${catPills}</div>
      <div class="card-meta" style="margin-bottom:14px;">${filtered.length} outil(s) affiché(s) sur ${tools.length}</div>
      <div class="tools-grid">
        ${cards || '<div class="card">Aucun outil ne correspond à votre filtre.</div>'}
      </div>
    `;
  }

  function bindToolsEvents() {
    const searchInput = document.getElementById("tool-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        toolSearch = e.target.value;
        render();
        const ref = document.getElementById("tool-search-input");
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toolCategory = btn.dataset.cat;
        render();
      });
    });

    document.querySelectorAll("[data-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.toolStatus[btn.dataset.tool] = btn.dataset.status;
        saveState();
        render();
      });
    });
  }

  // ---- Export / Import / Reset ----
  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fde-academy-progression.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Progression exportée en JSON.");
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object") throw new Error("Format invalide");
        state = {
          completedModules: parsed.completedModules || {},
          quizAnswers: parsed.quizAnswers || {},
          quizSubmitted: parsed.quizSubmitted || {},
          caseAnswers: {
            f1: (parsed.caseAnswers && parsed.caseAnswers.f1) || {},
            f2: (parsed.caseAnswers && parsed.caseAnswers.f2) || {},
            f3: (parsed.caseAnswers && parsed.caseAnswers.f3) || {}
          },
          caseSubmitted: parsed.caseSubmitted || {},
          toolStatus: parsed.toolStatus || {}
        };
        saveState();
        render();
        showToast("Progression importée avec succès.");
      } catch (e) {
        showToast("Fichier JSON invalide.");
      }
    };
    reader.readAsText(file);
  }

  // ---- Bootstrap ----
  function init() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("btn-export").addEventListener("click", exportJson);

    document.getElementById("input-import").addEventListener("change", (e) => {
      importJson(e.target.files[0]);
      e.target.value = "";
    });

    const modal = document.getElementById("reset-modal");
    document.getElementById("btn-open-reset").addEventListener("click", () => {
      modal.classList.remove("hidden");
    });
    document.getElementById("btn-cancel-reset").addEventListener("click", () => {
      modal.classList.add("hidden");
    });
    document.getElementById("btn-confirm-reset").addEventListener("click", () => {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      modal.classList.add("hidden");
      render();
      showToast("Progression réinitialisée.");
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
