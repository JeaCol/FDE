(function () {
  "use strict";

  const STORAGE_KEY = "fde_academy_state_v1";
  const SCHEMA_VERSION = 2;
  const PASS_THRESHOLD = 80;

  const DEFAULT_WORKSHOP = {
    projectName: "",
    contextOperator: "",
    contextWorkflow: "",
    contextConstraints: "",
    successMetric: "",
    successBaseline: "",
    successThreshold: "",
    successFail: "",
    wedgeIn: "",
    wedgeOut: "",
    integrationSources: "",
    integrationAccess: "",
    designArch: "",
    designFailure: "",
    designRollback: "",
    prodMilestones: "",
    prodRisks: "",
    prodApprovers: "",
    platformCore: "",
    platformCustom: "",
    stakeholderOperator: "",
    stakeholderEng: "",
    stakeholderSecurity: "",
    stakeholderExec: "",
    claims: [] // [{ type: "fait"|"hypothese"|"inconnu", text: string, invalidation: string }]
  };

  const EXAMPLE_WORKSHOP = {
    projectName: "Validation de factures fournisseurs — Filiale Industrie Est",
    contextOperator: "Équipe comptabilité fournisseurs (6 opérateurs), 200 factures/jour. Système de record : ERP SAP interne.",
    contextWorkflow: "Réception PDF par email -> saisie manuelle montant/TVA/PO dans SAP -> contrôle croisé sur Excel -> validation chef de service si > 5 000 EUR.",
    contextConstraints: "PII/RIB dans les PDF, exigence ZDR (zéro rétention) imposée par le RSSI, SSO Entra ID obligatoire, jalon pilote dans 3 semaines.",
    successMetric: "Temps médian de traitement par facture validée et taux de rejet opérateur des suggestions.",
    successBaseline: "6 min 30 s / facture (mesuré sur 150 factures via observation terrain), taux d'erreur de saisie 3,4 %.",
    successThreshold: "< 2 min 30 s / facture et >= 95 % de précision sur les champs critiques, adoption >= 75 % sur 5 opérateurs pilotes.",
    successFail: "Si après 2 semaines de pilote l'adoption reste < 50 % ou le taux d'erreur critique dépasse 2 %, arrêt et recadrage du wedge.",
    wedgeIn: "1 filiale (200 factures/jour), extraction assistée + rapprochement bon de commande, validation humaine obligatoire > 5 000 EUR.",
    wedgeOut: "Les 4 autres filiales, le paiement automatique bancaire, le RAG sur les contrats cadres (Phase 2).",
    integrationSources: "Export quotidien bons de commande SAP (CSV SFTP) + boîte mail dédiée factures PDF. Doublons observés sur 4 % des PDF.",
    integrationAccess: "SSO Entra ID (OIDC), RBAC par filiale (OPA), masquage déterministe des RIB avant tout appel LLM, secrets dans Vault.",
    designArch: "File SQS idempotente (clé hash PDF + n° facture), validation Pandera/Pydantic en entrée, quarantaine des lignes invalides, appel LLM borné évalué sur 80 factures réelles.",
    designFailure: "Dérive de séparateur décimal, PDF scanné illisible -> bascule quarantaine + file manuelle opérateur sans perte de données.",
    designRollback: "Feature flag kill switch (coupure ingestion auto en < 10 s) + procédure de reprise manuelle documentée et testée avant go-live.",
    prodMilestones: "S1 : golden dataset + SSO/masquage validés RSSI. S2 : mise en prod cohorte 5 opérateurs. S3 : bilan métrique Exec + décision Phase 2.",
    prodRisks: "Délai provisionnement Entra ID (Owner : Lead IAM client, échéance J+5). Qualité scans PDF anciens (Owner : FDE, quarantaine J+8).",
    prodApprovers: "RSSI (fiche blast radius), Lead Engineering client (runbook + contrat SFTP), VP Finance (Go Phase 2).",
    platformCore: "Connecteur SFTP idempotent avec quarantaine + module de masquage déterministe RIB/PII (réutilisable sur 4 comptes en pipe).",
    platformCustom: "Mapping des 12 codes analytiques spécifiques à SAP Filiale Est (coût estimé : 1 j/an, passation à l'IT client via fichier de config).",
    stakeholderOperator: "Dès lundi : vos factures Filiale Est apparaissent pré-remplies avec surlignage des écarts. Bouton « Reprendre en manuel » toujours actif sans perte de saisie.",
    stakeholderEng: "Contrat JSON Schema SFTP versionné, clé d'idempotence SHA-256, alertes Sentry/Grafana routées, runbook de rollback testé en pré-prod.",
    stakeholderSecurity: "RIB masqués de façon déterministe avant appel LLM, contrat ZDR actif, filtrage RBAC par filiale, journal d'audit horodaté des accès.",
    stakeholderExec: "Pilote 1 filiale livré dans 3 semaines avec validation humaine > 5 000 EUR. Décision demandée : sponsoriser le déblocage Entra ID sous 5 jours.",
    claims: [
      { type: "fait", text: "4 % des factures reçues sont des doublons de relance fournisseur (mesuré via DuckDB).", invalidation: "Déjà vérifié sur 600 factures réelles." },
      { type: "hypothese", text: "80 % des PDF ont une couche texte exploitable sans OCR lourd.", invalidation: "Si > 30 % sont des scans dégradés sur l'échantillon S1, activer un pipeline OCR dédié." },
      { type: "inconnu", text: "Délai réel de création du groupe Entra ID par l'équipe IAM centrale.", invalidation: "Réponse attendue du Lead IAM avant jeudi 16 h." }
    ]
  };

  const DEFAULT_STATE = {
    schemaVersion: SCHEMA_VERSION,
    completedModules: {},
    quizAnswers: {},
    quizSubmitted: {},
    caseAnswers: { f1: {}, f2: {}, f3: {} },
    caseSubmitted: {},
    toolStatus: {},
    workshop: structuredClone(DEFAULT_WORKSHOP)
  };

  let state = loadState();
  let currentView = "home";
  let currentSubtab = { f1: "theory", f2: "theory", f3: "theory" };
  let toolSearch = "";
  let toolCategory = "Toutes";
  let focusedToolId = null;
  let pendingModuleScroll = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(value) {
    return escapeHtml(value)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function sanitizeState(raw) {
    if (!isPlainObject(raw)) return null;

    const courses = window.FDE_DATA ? window.FDE_DATA.courses : [];
    const tools = window.FDE_DATA ? window.FDE_DATA.tools : [];
    const validModuleIds = new Set();
    const courseById = {};
    courses.forEach((c) => {
      courseById[c.id] = c;
      c.modules.forEach((m) => validModuleIds.add(m.id));
    });
    const validToolIds = new Set(tools.map((t) => t.id));
    const validToolStatuses = new Set(["todo", "learning", "mastered"]);

    const clean = structuredClone(DEFAULT_STATE);

    if (isPlainObject(raw.completedModules)) {
      Object.keys(raw.completedModules).forEach((mId) => {
        if (validModuleIds.has(mId) && raw.completedModules[mId] === true) {
          clean.completedModules[mId] = true;
        }
      });
    }

    if (isPlainObject(raw.quizAnswers)) {
      courses.forEach((c) => {
        const src = raw.quizAnswers[c.id];
        if (!isPlainObject(src)) return;
        const dst = {};
        c.quiz.forEach((q) => {
          const val = src[q.id];
          if (Number.isInteger(val) && val >= 0 && val < q.options.length) {
            dst[q.id] = val;
          }
        });
        if (Object.keys(dst).length > 0) clean.quizAnswers[c.id] = dst;
      });
    }

    if (isPlainObject(raw.quizSubmitted)) {
      courses.forEach((c) => {
        if (raw.quizSubmitted[c.id] === true) {
          const answers = clean.quizAnswers[c.id] || {};
          if (Object.keys(answers).length === c.quiz.length) {
            clean.quizSubmitted[c.id] = true;
          }
        }
      });
    }

    if (isPlainObject(raw.caseAnswers)) {
      courses.forEach((c) => {
        const src = raw.caseAnswers[c.id];
        if (!isPlainObject(src)) return;
        const dst = {};
        if (c.caseStudy.type === "role_matrix") {
          const validRoles = new Set(c.caseStudy.roles);
          c.caseStudy.scenarios.forEach((s) => {
            if (typeof src[s.id] === "string" && validRoles.has(src[s.id])) {
              dst[s.id] = src[s.id];
            }
          });
        } else if (c.caseStudy.type === "causal_audit") {
          c.caseStudy.steps.forEach((st) => {
            const val = src[st.id];
            if (Number.isInteger(val) && val >= 0 && val < st.options.length) {
              dst[st.id] = val;
            }
          });
        } else if (c.caseStudy.type === "capstone") {
          c.caseStudy.acts.forEach((act) => {
            const val = src[act.id];
            if (Number.isInteger(val) && val >= 0 && val < act.options.length) {
              dst[act.id] = val;
            }
          });
        }
        clean.caseAnswers[c.id] = dst;
      });
    }

    if (isPlainObject(raw.caseSubmitted)) {
      courses.forEach((c) => {
        if (raw.caseSubmitted[c.id] === true) {
          const needed = getCaseTotal(c);
          const count = Object.keys(clean.caseAnswers[c.id] || {}).length;
          if (count === needed) clean.caseSubmitted[c.id] = true;
        }
      });
    }

    if (isPlainObject(raw.toolStatus)) {
      Object.keys(raw.toolStatus).forEach((tId) => {
        if (validToolIds.has(tId) && validToolStatuses.has(raw.toolStatus[tId])) {
          clean.toolStatus[tId] = raw.toolStatus[tId];
        }
      });
    }

    if (isPlainObject(raw.workshop)) {
      Object.keys(DEFAULT_WORKSHOP).forEach((key) => {
        if (key === "claims") return;
        if (typeof raw.workshop[key] === "string") {
          clean.workshop[key] = raw.workshop[key].slice(0, 4000);
        }
      });
      if (Array.isArray(raw.workshop.claims)) {
        const validTypes = new Set(["fait", "hypothese", "inconnu"]);
        clean.workshop.claims = raw.workshop.claims
          .filter((item) => isPlainObject(item) && validTypes.has(item.type) && typeof item.text === "string" && item.text.trim())
          .slice(0, 50)
          .map((item) => ({
            type: item.type,
            text: item.text.trim().slice(0, 500),
            invalidation: typeof item.invalidation === "string" ? item.invalidation.trim().slice(0, 500) : ""
          }));
      }
    }

    return clean;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return sanitizeState(parsed) || structuredClone(DEFAULT_STATE);
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      state.schemaVersion = SCHEMA_VERSION;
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
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  // ---- Tool <-> Module Index ----
  function getToolById(toolId) {
    return window.FDE_DATA.tools.find((t) => t.id === toolId) || null;
  }

  function getModulesUsingTool(toolId) {
    const refs = [];
    window.FDE_DATA.courses.forEach((c) => {
      c.modules.forEach((m) => {
        if (Array.isArray(m.tools) && m.tools.includes(toolId)) {
          refs.push({ courseId: c.id, moduleId: m.id, code: m.code, title: m.title });
        }
      });
    });
    return refs;
  }

  // ---- Metrics Calculation ----
  function getCaseTotal(course) {
    if (course.caseStudy.type === "role_matrix") return course.caseStudy.scenarios.length;
    if (course.caseStudy.type === "causal_audit") return course.caseStudy.steps.length;
    if (course.caseStudy.type === "capstone") return course.caseStudy.acts.length;
    return 0;
  }

  function getCaseScore(course) {
    if (!state.caseSubmitted[course.id]) return null;
    const ans = state.caseAnswers[course.id] || {};
    if (course.caseStudy.type === "role_matrix") {
      const total = course.caseStudy.scenarios.length;
      const ok = course.caseStudy.scenarios.filter((s) => ans[s.id] === s.expected).length;
      return { ok, total, pct: total ? Math.round((ok / total) * 100) : 0 };
    }
    if (course.caseStudy.type === "causal_audit") {
      const total = course.caseStudy.steps.length;
      const ok = course.caseStudy.steps.filter((s) => ans[s.id] === s.expected).length;
      return { ok, total, pct: total ? Math.round((ok / total) * 100) : 0 };
    }
    if (course.caseStudy.type === "capstone") {
      const total = course.caseStudy.acts.length;
      const ok = course.caseStudy.acts.filter((a) => ans[a.id] === a.expected).length;
      return { ok, total, pct: total ? Math.round((ok / total) * 100) : 0 };
    }
    return null;
  }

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
    const quizPct = quizDone && totalQuestions ? Math.round((quizCorrect / totalQuestions) * 100) : null;
    const quizPassed = quizPct !== null && quizPct >= PASS_THRESHOLD;

    const caseDone = Boolean(state.caseSubmitted[course.id]);
    const caseScore = getCaseScore(course);
    const casePct = caseScore ? caseScore.pct : null;
    const casePassed = casePct !== null && casePct >= PASS_THRESHOLD;

    // 60% modules, 20% QCM score, 20% case study score
    const modWeight = totalModules ? (doneModules / totalModules) * 60 : 0;
    const quizWeight = quizPct !== null ? (quizPct / 100) * 20 : 0;
    const caseWeight = casePct !== null ? (casePct / 100) * 20 : 0;
    const pct = Math.round(modWeight + quizWeight + caseWeight);

    return {
      totalModules,
      doneModules,
      totalQuestions,
      quizDone,
      quizCorrect,
      quizPct,
      quizPassed,
      caseDone,
      caseScore,
      casePct,
      casePassed,
      pct
    };
  }

  function getGlobalStats() {
    const courses = window.FDE_DATA.courses;
    const statsByCourse = {};
    let totalModules = 0;
    let doneModules = 0;
    const quizScores = [];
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

    const f1 = statsByCourse.f1;
    const f2 = statsByCourse.f2;
    const f3 = statsByCourse.f3;

    let maturity = "Observateur";
    const blockers = [];

    const seniorReady =
      overallPct >= 85 &&
      f1.quizPassed && f1.casePassed &&
      f2.quizPassed && f2.casePassed &&
      f3.quizPassed && f3.casePassed &&
      masteredTools >= 12;

    const autonomousReady = overallPct >= 60 && f1.quizPassed && f2.quizPassed;
    const operationalReady = overallPct >= 35 && f1.quizPassed;

    if (seniorReady) {
      maturity = "Prêt pour la Phase B (Terrain)";
    } else if (autonomousReady) {
      maturity = "FDE Autonome";
      if (!f2.casePassed) blockers.push("Valider le cas pratique F2 avec un score ≥ 80 %.");
      if (!f3.quizPassed) blockers.push("Valider le QCM F3 avec un score ≥ 80 %.");
      if (!f3.casePassed) blockers.push("Valider le Capstone F3 (5 actes) avec un score ≥ 80 %.");
      if (masteredTools < 12) blockers.push(`Maîtriser au moins 12 outils terrain (${masteredTools}/12 actuellement).`);
      if (overallPct < 85) blockers.push(`Atteindre 85 % de progression globale (${overallPct}% actuellement).`);
    } else if (operationalReady) {
      maturity = "FDE Opérationnel";
      if (!f2.quizPassed) blockers.push("Valider le QCM F2 avec un score ≥ 80 % pour passer au niveau FDE Autonome.");
      if (overallPct < 60) blockers.push(`Atteindre 60 % de progression globale (${overallPct}% actuellement).`);
    } else if (overallPct >= 15) {
      maturity = "Apprenti FDE";
      if (!f1.quizPassed) blockers.push("Valider le QCM F1 avec un score ≥ 80 % pour passer au niveau FDE Opérationnel.");
      if (overallPct < 35) blockers.push(`Atteindre 35 % de progression globale (${overallPct}% actuellement).`);
    } else {
      blockers.push("Compléter les premiers modules F1 et atteindre 15 % de progression pour quitter le niveau Observateur.");
    }

    return {
      overallPct,
      totalModules,
      doneModules,
      avgQuiz,
      totalTools,
      masteredTools,
      learningTools,
      maturity,
      blockers,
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

  // ---- Hash Routing & Navigation ----
  function buildHash(viewId) {
    if (viewId === "f1" || viewId === "f2" || viewId === "f3") {
      const sub = currentSubtab[viewId] || "theory";
      return `#${viewId}/${sub}`;
    }
    if (viewId === "tools" && focusedToolId) {
      return `#tools/${focusedToolId}`;
    }
    return `#${viewId}`;
  }

  function applyHashFromLocation() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) {
      currentView = "home";
      focusedToolId = null;
      return;
    }
    const [part1, part2] = raw.split("/");
    if (part1 === "home" || part1 === "dashboard" || part1 === "workshop") {
      currentView = part1;
      focusedToolId = null;
    } else if (part1 === "tools") {
      currentView = "tools";
      focusedToolId = part2 && getToolById(part2) ? part2 : null;
    } else if (part1 === "f1" || part1 === "f2" || part1 === "f3") {
      currentView = part1;
      focusedToolId = null;
      if (part2 === "theory" || part2 === "quiz" || part2 === "case") {
        currentSubtab[part1] = part2;
      }
    }
  }

  function syncNavActive() {
    const homeBtn = document.getElementById("btn-home");
    if (homeBtn) homeBtn.classList.toggle("active", currentView === "home");
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === currentView);
    });
  }

  function switchView(viewId, opts) {
    const options = opts || {};
    currentView = viewId;
    if (options.subtab && (viewId === "f1" || viewId === "f2" || viewId === "f3")) {
      currentSubtab[viewId] = options.subtab;
    }
    focusedToolId = options.toolId || null;
    pendingModuleScroll = options.moduleId || null;

    const targetHash = buildHash(viewId);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    syncNavActive();
    document.getElementById("sidebar").classList.remove("open");
    render();
    if (!pendingModuleScroll) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function render() {
    const titleEl = document.getElementById("view-title");
    const subEl = document.getElementById("view-subtitle");
    const container = document.getElementById("view-container");

    syncNavActive();

    if (currentView === "home") {
      titleEl.textContent = "Accueil — FDE Academy";
      subEl.textContent = "Comprendre le métier de Forward Deployed Engineer par le terrain et se former sans friction.";
      container.innerHTML = renderHomeView();
      bindHomeEvents();
    } else if (currentView === "dashboard") {
      titleEl.textContent = "Tableau de bord";
      subEl.textContent = "Suivi de progression, validation des acquis et maîtrise des outils terrain.";
      container.innerHTML = renderDashboard();
      bindDashboardEvents();
    } else if (currentView === "tools") {
      titleEl.textContent = "Catalogue d'outils FDE";
      subEl.textContent = "22 outils terrain classés par domaine, usage et pièges à éviter.";
      container.innerHTML = renderToolsView();
      bindToolsEvents();
    } else if (currentView === "workshop") {
      titleEl.textContent = "Atelier Cadrage FDE (7 étapes)";
      subEl.textContent = "Transformez un problème flou en plan déployable avec garde-fous, hypothèses et export Markdown.";
      container.innerHTML = renderWorkshopView();
      bindWorkshopEvents();
    } else {
      const course = window.FDE_DATA.courses.find((c) => c.id === currentView);
      if (!course) return;
      titleEl.textContent = course.code + " — " + course.title;
      subEl.textContent = course.subtitle;
      container.innerHTML = renderCourseView(course);
      bindCourseEvents(course);

      if (pendingModuleScroll) {
        const target = document.getElementById("module-" + pendingModuleScroll);
        pendingModuleScroll = null;
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.add("highlighted");
          setTimeout(() => target.classList.remove("highlighted"), 2400);
        }
      }
    }
    updateSidebarMetrics();
  }

  // ---- Home View ----
  function renderHomeView() {
    return `
      <section class="home-hero">
        <div class="home-eyebrow">Forward Deployed Engineer — Réalité terrain</div>
        <h2>Transformer un problème opérationnel flou en système qui tourne chez le client</h2>
        <p>
          Derrière le titre à la mode de <strong>Forward Deployed Engineer (FDE)</strong> — popularisé par Palantir puis repris dans la vague IA — se cache un besoin très concret : un produit logiciel B2B échoue rarement par manque de fonctionnalités, il échoue à l'atterrissage dans un système d'information client réel (données imparfaites, SSO/RBAC stricts, processus métier non écrits).
        </p>
        <p>
          Le rôle combine deux mandats indissociables : <strong>porter la mise en production réelle</strong> d'un premier périmètre utile chez le client (le <em>wedge</em>), puis <strong>rapatrier dans le produit core</strong> ce qui se généralise afin que chaque nouveau déploiement coûte moins cher que le précédent.
        </p>
        <div class="home-cta-row">
          <button type="button" class="btn btn-primary" data-home-goto="f1">Commencer la Formation 1</button>
          <button type="button" class="btn btn-secondary" data-home-goto="dashboard">Voir le Tableau de bord</button>
          <button type="button" class="btn btn-secondary" data-home-goto="tools">Explorer les 22 outils</button>
          <button type="button" class="btn btn-secondary" data-home-goto="workshop">Ouvrir l'Atelier Cadrage</button>
        </div>
      </section>

      <div class="home-section-head">
        <h3>Le rôle en trois situations réelles</h3>
        <p>Ce qu'un FDE fait concrètement entre le lendemain de la signature et la passation.</p>
      </div>

      <section class="stories-grid">
        <article class="story-card">
          <div class="story-meta">
            <span class="badge badge-accent">Story 01</span>
            <span class="badge badge-neutral">Industrie · Facturation</span>
          </div>
          <h4>La démo parfaite qui s'échoue sur le SI réel</h4>
          <p class="story-step">
            <strong>Blocage :</strong> Après une démo brillante sur 20 PDF propres, un groupe industriel signe pour automatiser le rapprochement fournisseurs sur 5 filiales. Dès le Jour 1, l'export brut révèle 18 % de scans dégradés, 4 % de doublons de relance, des RIB que le RSSI interdit d'envoyer vers un LLM et un ERP sans droits par filiale.
          </p>
          <p class="story-step">
            <strong>Action FDE :</strong> Profilage DuckDB en 2 heures, redécoupage en wedge 1 filiale sans paiement automatique, masquage déterministe des RIB avant appel modèle, quarantaine des lignes invalides et validation humaine au-dessus de 5 000 EUR.
          </p>
          <div class="story-outcome">
            <strong>Résultat :</strong> Feu vert RSSI en 4 jours, pilote en production à S3, temps médian ramené de 6m30 à 2m45 — et le module de masquage RIB remonte dans le produit core pour 4 autres clients.
          </div>
        </article>

        <article class="story-card">
          <div class="story-meta">
            <span class="badge badge-accent">Story 02</span>
            <span class="badge badge-neutral">Logistique · Adoption</span>
          </div>
          <h4>L'outil « techniquement vert » contourné par les opérateurs</h4>
          <p class="story-step">
            <strong>Blocage :</strong> Un outil de tri automatique de tickets logistiques tourne depuis 10 jours avec 99,8 % de HTTP 200 et 160 ms de latence. Pourtant, 85 % des opérateurs le contournent et reviennent discrètement sur leur fichier Excel.
          </p>
          <p class="story-step">
            <strong>Action FDE :</strong> Trois heures d'observation silencieuse sur le poste de trois opérateurs. Diagnostic immédiat : le cahier des charges a oublié les commandes partielles et l'écran ne permet aucune reprise manuelle sans perdre la saisie. Restreindre le wedge aux 2 typologies propres, ajouter une bascule manuelle en 1 clic et instrumenter le taux d'acceptation métier.
          </p>
          <div class="story-outcome">
            <strong>Résultat :</strong> Adoption mesurée remontée à 82 % en deux semaines sur une cohorte pilote, puis généralisation progressive derrière feature flag et kill switch testé.
          </div>
        </article>

        <article class="story-card">
          <div class="story-meta">
            <span class="badge badge-accent">Story 03</span>
            <span class="badge badge-neutral">Services · IA &amp; RAG</span>
          </div>
          <h4>Débloquer un projet IA pris entre hype et sécurité</h4>
          <p class="story-step">
            <strong>Blocage :</strong> Un client veut indexer tous ses contrats groupe dans un vector store unique et fine-tuner un modèle maison car le prototype RAG plafonne à 74 % de précision sur les barèmes de remises. Le RSSI s'inquiète d'une fuite entre filiales.
          </p>
          <p class="story-step">
            <strong>Action FDE :</strong> Refus du fine-tuning prématuré. Constitution d'un golden dataset de 100 questions réelles : 70 % des erreurs viennent de tableaux mal découpés et de références exactes ratées par le vectoriel pur. Passage en recherche hybride (BM25 + vecteurs), filtrage ACL dur par filiale au niveau de l'index, citations vérifiables et règle d'abstention.
          </p>
          <div class="story-outcome">
            <strong>Résultat :</strong> Précision portée à 94 % en CI sans fine-tuning, zéro fuite inter-filiales prouvée par tests automatisés, et déploiement validé par le RSSI.
          </div>
        </article>
      </section>

      <div class="home-section-head">
        <h3>Objet de FDE Academy et démarche pédagogique</h3>
        <p>Un référentiel autonome, sans inscription ni dépendance externe, conçu pour passer de la clarification du rôle à la pratique terrain.</p>
      </div>

      <section class="approach-grid">
        <div class="approach-card">
          <span class="badge badge-neutral">1 · Frontières (F1)</span>
          <h4>Démêler mandat réel et buzzword</h4>
          <p>Clarifier quand un rôle FDE a du sens économique, où s'arrêtent Avant-vente, SWE Produit, TAM et ESN, et comment repérer les quatre dérives qui tuent une équipe déployée.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-home-goto="f1">Ouvrir F1</button>
        </div>
        <div class="approach-card">
          <span class="badge badge-neutral">2 · Méthode &amp; Séniorité (F2 &amp; F3)</span>
          <h4>Apprendre la boucle couplée par le réel</h4>
          <p>13 modules rédigés en profondeur, 32 QCM commentés (validation à ≥ 80 %) et 3 cas pratiques progressifs jusqu'au capstone en 5 actes couvrant intégration hostile, IA/RAG, incidents et 4 parties prenantes.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-home-goto="f2">Ouvrir F2</button>
        </div>
        <div class="approach-card">
          <span class="badge badge-neutral">3 · Outillage (Catalogue)</span>
          <h4>Arbitrer ses outils sans effet de mode</h4>
          <p>22 fiches opérationnelles détaillées (mise en œuvre, arbitrages entre alternatives, garde-fous et critères de passation) reliées directement aux modules de cours correspondants.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-home-goto="tools">Ouvrir le Catalogue</button>
        </div>
        <div class="approach-card">
          <span class="badge badge-neutral">4 · Pratique (Atelier 7 étapes)</span>
          <h4>Cadrer un vrai déploiement client</h4>
          <p>Un atelier interactif guidé avec garde-fous en direct, registre Fait / Hypothèse / Inconnu, 4 synthèses parties prenantes et export Markdown prêt à partager.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-home-goto="workshop">Ouvrir l'Atelier</button>
        </div>
      </section>

      <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div style="font-size:0.88rem; color:var(--text-muted);">
          <strong>Fonctionnement 100 % local :</strong> aucune donnée n'est envoyée vers un serveur. Votre progression, vos scores et votre Atelier Cadrage restent dans votre navigateur (avec export/import JSON en haut à droite).
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-home-goto="dashboard">Accéder au Tableau de bord</button>
      </div>
    `;
  }

  function bindHomeEvents() {
    document.querySelectorAll("[data-home-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.homeGoto));
    });
  }

  // ---- Dashboard View ----
  function renderDashboard() {
    const g = getGlobalStats();
    const courses = window.FDE_DATA.courses;

    const courseRowsHtml = courses
      .map((c) => {
        const st = g.statsByCourse[c.id];
        const quizBadge = st.quizDone
          ? `<span class="badge ${st.quizPassed ? "badge-success" : "badge-warning"}">QCM : ${st.quizCorrect}/${st.totalQuestions} (${st.quizPct}%)${st.quizPassed ? "" : " — < 80%"}</span>`
          : `<span class="badge badge-neutral">QCM : non passé (${st.totalQuestions} q.)</span>`;
        const caseBadge = st.caseDone
          ? `<span class="badge ${st.casePassed ? "badge-success" : "badge-warning"}">Cas pratique : ${st.caseScore.ok}/${st.caseScore.total} (${st.casePct}%)</span>`
          : `<span class="badge badge-neutral">Cas pratique : à faire</span>`;

        return `
          <div class="course-progress-row">
            <div class="course-progress-top">
              <div>
                <strong>${escapeHtml(c.code)} — ${escapeHtml(c.title)}</strong>
                <div class="card-meta">${escapeHtml(c.duration)} · Modules : ${st.doneModules}/${st.totalModules}</div>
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

    const blockersHtml = g.blockers.length
      ? `<ul class="blockers-list">${g.blockers.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      : `<ul class="blockers-list"><li class="ok">Tous les seuils de validation (≥ 80 %) sont atteints. Prêt pour la Phase B (4 preuves terrain).</li></ul>`;

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Progression globale</div>
          <div class="kpi-value">${g.overallPct}%</div>
          <div class="kpi-sub">Niveau : <strong>${escapeHtml(g.maturity)}</strong></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Modules validés</div>
          <div class="kpi-value">${g.doneModules}/${g.totalModules}</div>
          <div class="kpi-sub">Cours théoriques complétés</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Score moyen QCM</div>
          <div class="kpi-value">${g.avgQuiz !== null ? g.avgQuiz + "%" : "—"}</div>
          <div class="kpi-sub">Seuil de validation : ${PASS_THRESHOLD} %</div>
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
            <div class="card-meta">Cours (60 %), QCM (20 %) et cas pratique (20 %).</div>
          </div>
        </div>
        ${courseRowsHtml}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Critères pour passer au niveau suivant</div>
            <div class="card-meta">Niveau actuel : ${escapeHtml(g.maturity)}</div>
          </div>
          <button class="btn btn-secondary btn-sm" data-goto="workshop">Ouvrir l'Atelier Cadrage</button>
        </div>
        ${blockersHtml}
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
          <strong>${escapeHtml(course.code)} : ${escapeHtml(course.title)}</strong>
          <span class="badge ${st.pct === 100 ? "badge-success" : "badge-accent"}">Progression : ${st.pct}%</span>
        </div>
        <div class="course-meta-row">
          <span><strong>Durée :</strong> ${escapeHtml(course.duration)}</span>
          <span><strong>Public :</strong> ${escapeHtml(course.audience)}</span>
          <span><strong>Prérequis :</strong> ${escapeHtml(course.prerequisite)}</span>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab ${activeTab === "theory" ? "active" : ""}" data-subtab="theory">
          Cours théorique (${st.doneModules}/${st.totalModules})
        </button>
        <button class="subtab ${activeTab === "quiz" ? "active" : ""}" data-subtab="quiz">
          QCM (${course.quiz.length} q.)${st.quizDone ? " — " + st.quizPct + "%" : ""}
        </button>
        <button class="subtab ${activeTab === "case" ? "active" : ""}" data-subtab="case">
          Cas pratique ${st.caseDone ? "(" + st.caseScore.ok + "/" + st.caseScore.total + ")" : ""}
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

          <line x1="155" y1="63" x2="184" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="333" y1="63" x2="362" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="511" y1="63" x2="540" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>
          <line x1="689" y1="63" x2="718" y2="63" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrow)"></line>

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
        const paras = (m.paragraphs || []).map((p) => `<p>${formatInline(p)}</p>`).join("");
        const bullets = m.bullets
          ? `<ul>${m.bullets.map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`
          : "";
        let tableHtml = "";
        if (m.table) {
          const ths = m.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
          const trs = m.table.rows
            .map(
              (row) =>
                `<tr>${row.map((cell, idx) => `<td>${idx === 0 ? "<strong>" + escapeHtml(cell) + "</strong>" : formatInline(cell)}</td>`).join("")}</tr>`
            )
            .join("");
          tableHtml = `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        const sectionsHtml = (m.sections || [])
          .map((sec) => {
            const sParas = (sec.paragraphs || []).map((p) => `<p>${formatInline(p)}</p>`).join("");
            const sBullets = sec.bullets
              ? `<ul>${sec.bullets.map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`
              : "";
            const sExample = sec.example
              ? `<div class="module-example"><div class="module-example-title">${escapeHtml(sec.example.title)}</div><p>${formatInline(sec.example.body)}</p></div>`
              : "";
            return `
              <div class="module-section">
                <h3>${escapeHtml(sec.heading)}</h3>
                ${sParas}
                ${sBullets}
                ${sExample}
              </div>
            `;
          })
          .join("");
        const callout = m.callout ? `<div class="callout">${formatInline(m.callout)}</div>` : "";

        let toolsHtml = "";
        if (Array.isArray(m.tools) && m.tools.length > 0) {
          const chips = m.tools
            .map((tId) => {
              const t = getToolById(tId);
              if (!t) return "";
              return `<button type="button" class="link-chip" data-open-tool="${escapeHtml(t.id)}">${escapeHtml(t.name)}</button>`;
            })
            .filter(Boolean)
            .join("");
          if (chips) {
            toolsHtml = `<div class="cross-links"><span class="cross-links-label">Outils associés :</span>${chips}</div>`;
          }
        }

        return `
          <article class="module-card ${done ? "completed" : ""}" id="module-${escapeHtml(m.id)}">
            <div class="module-header">
              <div class="module-title-wrap">
                <span class="module-code">${escapeHtml(m.code)}</span>
                <strong>${escapeHtml(m.title)}</strong>
              </div>
              <button class="btn btn-sm ${done ? "btn-success" : "btn-secondary"}" data-toggle-module="${escapeHtml(m.id)}">
                ${done ? "Validé" : "Marquer comme lu"}
              </button>
            </div>
            <div class="module-body">
              ${paras}
              ${tableHtml}
              ${sectionsHtml}
              ${bullets}
              ${callout}
              ${toolsHtml}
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
                <input type="radio" name="${escapeHtml(q.id)}" value="${oIdx}" ${selected === oIdx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                <span>${escapeHtml(opt)}</span>
              </label>
            `;
          })
          .join("");

        let feedback = "";
        if (submitted) {
          const isOk = selected === q.answer;
          feedback = `
            <div class="quiz-feedback ${isOk ? "correct" : "wrong"}">
              <strong>${isOk ? "Bonne réponse." : "Réponse attendue : " + escapeHtml(q.options[q.answer])}</strong><br>
              ${escapeHtml(q.explanation)}
            </div>
          `;
        }

        return `
          <div class="quiz-question">
            <div class="quiz-q-title">Question ${idx + 1}/${course.quiz.length}. ${escapeHtml(q.question)}</div>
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
            <div class="card-meta">${st.quizPassed ? "Seuil de validation (≥ 80 %) atteint." : "Score inférieur au seuil de 80 % : relisez les explications puis retentez le QCM."}</div>
          </div>
          <button class="btn btn-secondary" id="btn-retry-quiz">Refaire le QCM</button>
        </div>
      `;
    } else {
      footer = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span class="card-meta">Seuil de validation : ${PASS_THRESHOLD} % minimum (${Math.ceil((course.quiz.length * PASS_THRESHOLD) / 100)}/${course.quiz.length}).</span>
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

    let body = `<div class="card"><div class="card-title">${escapeHtml(cs.title)}</div><p style="margin-top:8px; font-size:0.92rem; color:var(--text-muted);">${escapeHtml(cs.intro)}</p></div>`;

    if (cs.type === "role_matrix") {
      body += cs.scenarios
        .map((s, idx) => {
          const chosen = ans[s.id];
          const pills = cs.roles
            .map(
              (r) =>
                `<button type="button" class="choice-pill ${chosen === r ? "selected" : ""}" data-case-key="${escapeHtml(s.id)}" data-case-val="${escapeHtml(r)}" ${submitted ? "disabled" : ""}>${escapeHtml(r)}</button>`
            )
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === s.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Arbitrage correct (" + escapeHtml(s.expected) + ")." : "Rôle attendu : " + escapeHtml(s.expected) + "."}</strong> ${escapeHtml(s.rationale)}</div>`;
          }
          return `
            <div class="case-scenario">
              <strong>Scénario ${idx + 1}</strong>
              <p style="margin-top:6px; font-size:0.92rem;">${escapeHtml(s.text)}</p>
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
                  <input type="radio" name="case_${escapeHtml(st.id)}" value="${idx}" ${chosen === idx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                  <span>${escapeHtml(opt)}</span>
                </label>
              `;
            })
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === st.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Analyse correcte." : "Arbitrage attendu :"}</strong> ${escapeHtml(st.explanation)}</div>`;
          }
          return `
            <div class="case-scenario">
              <div class="quiz-q-title">${escapeHtml(st.prompt)}</div>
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
                  <input type="radio" name="case_${escapeHtml(act.id)}" value="${idx}" ${chosen === idx ? "checked" : ""} ${submitted ? "disabled" : ""}>
                  <span>${escapeHtml(opt)}</span>
                </label>
              `;
            })
            .join("");
          let fb = "";
          if (submitted) {
            const ok = chosen === act.expected;
            fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}"><strong>${ok ? "Décision solide." : "Arbitrage FDE attendu :"}</strong> ${escapeHtml(act.explanation)}</div>`;
          }
          return `
            <div class="case-scenario">
              <span class="badge badge-accent" style="margin-bottom:8px;">${escapeHtml(act.day)}</span>
              <p style="font-size:0.93rem; margin-bottom:12px;">${escapeHtml(act.situation)}</p>
              <div class="quiz-options">${opts}</div>
              ${fb}
            </div>
          `;
        })
        .join("");
    }

    if (submitted) {
      const sc = getCaseScore(course);
      const passed = sc.pct >= PASS_THRESHOLD;
      body += `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong>Bilan du cas pratique : ${sc.ok}/${sc.total} arbitrages alignés (${sc.pct}%)</strong>
            <div class="card-meta">${passed ? "Seuil de validation (≥ 80 %) atteint." : "Score inférieur au seuil de 80 % : relisez les arbitrages puis recommencez."}</div>
          </div>
          <button class="btn btn-secondary" id="btn-retry-case">Recommencer le cas pratique</button>
        </div>
      `;
    } else {
      body += `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span class="card-meta">Seuil de validation : ${PASS_THRESHOLD} % minimum.</span>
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
        const targetHash = buildHash(course.id);
        if (window.location.hash !== targetHash) window.location.hash = targetHash;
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

    document.querySelectorAll("[data-open-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toolCategory = "Toutes";
        toolSearch = "";
        switchView("tools", { toolId: btn.dataset.openTool });
      });
    });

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
        if (Object.keys(ans).length < getCaseTotal(course)) {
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
  function getFilteredTools() {
    const tools = window.FDE_DATA.tools;
    if (focusedToolId) {
      const exact = tools.find((t) => t.id === focusedToolId);
      if (exact) return [exact];
    }
    const q = toolSearch.trim().toLowerCase();
    return tools.filter((t) => {
      const matchCat = toolCategory === "Toutes" || t.category === toolCategory;
      const guideText = (t.guide || [])
        .map((g) => [g.heading, ...(g.paragraphs || []), ...(g.bullets || [])].join(" "))
        .join(" ")
        .toLowerCase();
      const matchText =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.when.toLowerCase().includes(q) ||
        t.pitfall.toLowerCase().includes(q) ||
        guideText.includes(q);
      return matchCat && matchText;
    });
  }

  function renderToolsGridHtml(filtered) {
    if (filtered.length === 0) {
      return '<div class="card">Aucun outil ne correspond à votre filtre.</div>';
    }
    return filtered
      .map((t) => {
        const st = state.toolStatus[t.id] || "todo";
        const modRefs = getModulesUsingTool(t.id);
        const refsHtml = modRefs.length
          ? `<div class="cross-links"><span class="cross-links-label">Vu dans :</span>${modRefs
              .map(
                (r) =>
                  `<button type="button" class="link-chip" data-open-module-course="${escapeHtml(r.courseId)}" data-open-module-id="${escapeHtml(r.moduleId)}">${escapeHtml(r.code)}</button>`
              )
              .join("")}</div>`
          : "";

        const guideHtml =
          Array.isArray(t.guide) && t.guide.length > 0
            ? `<div class="tool-guide">${t.guide
                .map((blk) => {
                  const ps = (blk.paragraphs || []).map((p) => `<p>${formatInline(p)}</p>`).join("");
                  const ul = blk.bullets
                    ? `<ul>${blk.bullets.map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`
                    : "";
                  return `<div class="tool-guide-block"><h4>${escapeHtml(blk.heading)}</h4>${ps}${ul}</div>`;
                })
                .join("")}</div>`
            : "";

        return `
          <div class="tool-card ${focusedToolId === t.id ? "highlighted" : ""}">
            <div class="tool-card-top">
              <div class="tool-name">${escapeHtml(t.name)}</div>
              <span class="badge badge-neutral">${escapeHtml(t.category)}</span>
            </div>
            <div class="tool-desc">${formatInline(t.role)}</div>
            <div class="tool-meta">
              <strong>Quand l'utiliser :</strong> ${formatInline(t.when)}<br>
              <strong>Piège à éviter :</strong> ${formatInline(t.pitfall)}
            </div>
            ${guideHtml}
            <div class="tool-status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" data-tool="${escapeHtml(t.id)}" data-status="todo">À découvrir</button>
              <button class="status-btn ${st === "learning" ? "active-learning" : ""}" data-tool="${escapeHtml(t.id)}" data-status="learning">En cours</button>
              <button class="status-btn ${st === "mastered" ? "active-mastered" : ""}" data-tool="${escapeHtml(t.id)}" data-status="mastered">Maîtrisé</button>
            </div>
            ${refsHtml}
          </div>
        `;
      })
      .join("");
  }

  function renderToolsView() {
    const tools = window.FDE_DATA.tools;
    const categories = ["Toutes", ...new Set(tools.map((t) => t.category))];
    const filtered = getFilteredTools();

    const catPills = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${!focusedToolId && toolCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    const focusBanner = focusedToolId
      ? `<div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:12px 16px;">
          <span style="font-size:0.88rem;">Filtre actif depuis un module : outil ciblé.</span>
          <button class="btn btn-secondary btn-sm" id="btn-clear-tool-focus">Afficher les ${tools.length} outils</button>
        </div>`
      : "";

    return `
      ${focusBanner}
      <div class="tools-controls">
        <input type="search" id="tool-search-input" class="search-input" placeholder="Rechercher un outil, un usage ou un piège (ex. SSO, eval, DuckDB)..." value="${escapeHtml(toolSearch)}">
      </div>
      <div class="category-pills">${catPills}</div>
      <div id="tools-results-meta" class="card-meta" style="margin-bottom:14px;">${filtered.length} outil(s) affiché(s) sur ${tools.length}</div>
      <div id="tools-grid" class="tools-grid">
        ${renderToolsGridHtml(filtered)}
      </div>
    `;
  }

  function bindToolsGridEvents() {
    document.querySelectorAll("[data-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.toolStatus[btn.dataset.tool] = btn.dataset.status;
        saveState();
        updateToolsGridOnly();
      });
    });

    document.querySelectorAll("[data-open-module-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.openModuleCourse, {
          subtab: "theory",
          moduleId: btn.dataset.openModuleId
        });
      });
    });
  }

  function updateToolsGridOnly() {
    const filtered = getFilteredTools();
    const metaEl = document.getElementById("tools-results-meta");
    const gridEl = document.getElementById("tools-grid");
    if (metaEl) metaEl.textContent = `${filtered.length} outil(s) affiché(s) sur ${window.FDE_DATA.tools.length}`;
    if (gridEl) {
      gridEl.innerHTML = renderToolsGridHtml(filtered);
      bindToolsGridEvents();
    }
  }

  function bindToolsEvents() {
    const searchInput = document.getElementById("tool-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        focusedToolId = null;
        toolSearch = e.target.value;
        updateToolsGridOnly();
      });
    }

    const clearFocusBtn = document.getElementById("btn-clear-tool-focus");
    if (clearFocusBtn) {
      clearFocusBtn.addEventListener("click", () => {
        switchView("tools");
      });
    }

    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusedToolId = null;
        toolCategory = btn.dataset.cat;
        const targetHash = buildHash("tools");
        if (window.location.hash !== targetHash) window.location.hash = targetHash;
        render();
      });
    });

    bindToolsGridEvents();
  }

  // ---- Workshop View (Atelier Cadrage FDE 7 étapes) ----
  function computeWorkshopGuardrails(w) {
    const alerts = [];
    const hasDesign = Boolean(w.designArch.trim() || w.designFailure.trim());
    const hasSuccess = Boolean(w.successMetric.trim() && w.successBaseline.trim());
    if (hasDesign && !hasSuccess) {
      alerts.push({
        level: "danger",
        text: "Garde-fou FDE : vous rédigez un design (étape 5) alors que la métrique opérationnelle et la baseline (étape 2) ne sont pas encore posées."
      });
    }
    const hasProd = Boolean(w.prodMilestones.trim() || w.prodRisks.trim());
    if (hasProd && !w.designRollback.trim()) {
      alerts.push({
        level: "warning",
        text: "Sûreté opérationnelle : la mise en prod (étape 6) est planifiée sans stratégie de rollback / kill switch (étape 5)."
      });
    }
    if (w.wedgeIn.trim() && !w.wedgeOut.trim()) {
      alerts.push({
        level: "warning",
        text: "Wedge incomplet : nommez explicitement ce qui est DEHORS du périmètre initial pour éviter la dérive."
      });
    }
    if (w.wedgeIn.trim() && !w.platformCore.trim() && !w.platformCustom.trim()) {
      alerts.push({
        level: "warning",
        text: "Retour plateforme manquant (étape 7) : précisez ce qui revient dans le produit core vs ce qui reste custom et son coût."
      });
    }
    if (alerts.length === 0 && hasSuccess && w.wedgeIn.trim() && w.designRollback.trim()) {
      alerts.push({
        level: "ok",
        text: "Garde-fous respectés : métrique, baseline, périmètre wedge et rollback sont renseignés."
      });
    }
    return alerts;
  }

  function renderWorkshopGuardrailsHtml() {
    const alerts = computeWorkshopGuardrails(state.workshop);
    if (alerts.length === 0) return "";
    return `<div class="guardrail-list">${alerts
      .map((a) => `<div class="guardrail-alert ${a.level}">${escapeHtml(a.text)}</div>`)
      .join("")}</div>`;
  }

  function renderWorkshopClaimsHtml() {
    const claims = state.workshop.claims || [];
    if (claims.length === 0) {
      return '<div class="card-meta" style="margin-top:8px;">Aucun élément enregistré. Distinguez explicitement faits observés, hypothèses et inconnus bloquants.</div>';
    }
    const labels = { fait: "Fait", hypothese: "Hypothèse", inconnu: "Inconnu" };
    return `<div class="claim-list">${claims
      .map(
        (c, idx) => `
        <div class="claim-item">
          <div>
            <span class="claim-tag ${escapeHtml(c.type)}">${labels[c.type] || escapeHtml(c.type)}</span>
            <strong>${escapeHtml(c.text)}</strong>
            ${c.invalidation ? `<div class="card-meta" style="margin-top:3px;">Critère d'invalidation / vérification : ${escapeHtml(c.invalidation)}</div>` : ""}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-del-claim="${idx}">Retirer</button>
        </div>
      `
      )
      .join("")}</div>`;
  }

  function renderWorkshopView() {
    const w = state.workshop;
    return `
      <div class="workshop-toolbar">
        <div class="card-meta">Cadrage opérationnel en 7 étapes. Sauvegarde automatique dans le navigateur.</div>
        <div class="workshop-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-ws-example">Charger un exemple terrain</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-ws-copy-md">Copier en Markdown</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-ws-download-md">Télécharger .md</button>
          <button type="button" class="btn btn-danger-outline btn-sm" id="btn-ws-clear">Vider</button>
        </div>
      </div>

      <div id="workshop-guardrails">${renderWorkshopGuardrailsHtml()}</div>

      <section class="workshop-section">
        <div class="field-group">
          <label for="ws-projectName">Nom du déploiement / compte</label>
          <input id="ws-projectName" class="field-input" data-ws-field="projectName" placeholder="Ex. Validation de factures fournisseurs — Filiale Est" value="${escapeHtml(w.projectName)}">
        </div>
      </section>

      <div class="workshop-grid">
        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">1</span>
            <strong>Contexte</strong>
          </div>
          <div class="field-group">
            <label for="ws-contextOperator">Opérateur &amp; système de record</label>
            <textarea id="ws-contextOperator" class="field-textarea" data-ws-field="contextOperator" placeholder="Qui agit réellement, volume, quel système fait foi ?">${escapeHtml(w.contextOperator)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-contextWorkflow">Workflow actuel observé</label>
            <textarea id="ws-contextWorkflow" class="field-textarea" data-ws-field="contextWorkflow" placeholder="Étapes réelles, Excel parallèles, coût d'une erreur...">${escapeHtml(w.contextWorkflow)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-contextConstraints">Contraintes (sécu, légal, dispo, délai)</label>
            <textarea id="ws-contextConstraints" class="field-textarea" data-ws-field="contextConstraints" placeholder="PII, ZDR, SSO, résidence des données, échéance...">${escapeHtml(w.contextConstraints)}</textarea>
          </div>
        </section>

        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">2</span>
            <strong>Succès &amp; Baseline</strong>
          </div>
          <div class="field-group">
            <label for="ws-successMetric">Métrique opérationnelle</label>
            <input id="ws-successMetric" class="field-input" data-ws-field="successMetric" placeholder="Temps économisé, taux d'erreur métier, adoption..." value="${escapeHtml(w.successMetric)}">
          </div>
          <div class="field-group">
            <label for="ws-successBaseline">Baseline mesurée</label>
            <input id="ws-successBaseline" class="field-input" data-ws-field="successBaseline" placeholder="Chiffre observé avant déploiement" value="${escapeHtml(w.successBaseline)}">
          </div>
          <div class="field-group">
            <label for="ws-successThreshold">Seuil « assez bon pour déployer »</label>
            <textarea id="ws-successThreshold" class="field-textarea" data-ws-field="successThreshold" placeholder="Cible chiffrée sur cohorte pilote">${escapeHtml(w.successThreshold)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-successFail">Condition d'échec / arrêt</label>
            <input id="ws-successFail" class="field-input" data-ws-field="successFail" placeholder="À quel seuil on coupe ou on recadre ?" value="${escapeHtml(w.successFail)}">
          </div>
        </section>

        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">3</span>
            <strong>Wedge (Dedans / Dehors)</strong>
          </div>
          <div class="field-group">
            <label for="ws-wedgeIn">DEDANS (une seule boucle de valeur en 2–4 sem.)</label>
            <textarea id="ws-wedgeIn" class="field-textarea" data-ws-field="wedgeIn" placeholder="Entrée réelle -> action/décision -> mesure -> itération">${escapeHtml(w.wedgeIn)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-wedgeOut">DEHORS (explicitement écarté de la V1)</label>
            <textarea id="ws-wedgeOut" class="field-textarea" data-ws-field="wedgeOut" placeholder="Autres filiales, écritures irréversibles, features Phase 2...">${escapeHtml(w.wedgeOut)}</textarea>
          </div>
        </section>

        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">4</span>
            <strong>Intégration en milieu réel</strong>
          </div>
          <div class="field-group">
            <label for="ws-integrationSources">Sources, qualité des données &amp; schémas</label>
            <textarea id="ws-integrationSources" class="field-textarea" data-ws-field="integrationSources" placeholder="APIs, exports, doublons, valeurs nulles, fraîcheur...">${escapeHtml(w.integrationSources)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-integrationAccess">Identité, droits (SSO/RBAC) &amp; effets de bord</label>
            <textarea id="ws-integrationAccess" class="field-textarea" data-ws-field="integrationAccess" placeholder="OIDC/SAML, cloisonnement tenant, masquage PII...">${escapeHtml(w.integrationAccess)}</textarea>
          </div>
        </section>

        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">5</span>
            <strong>Design déployable</strong>
          </div>
          <div class="field-group">
            <label for="ws-designArch">Architecture minimale &amp; trade-offs</label>
            <textarea id="ws-designArch" class="field-textarea" data-ws-field="designArch" placeholder="Batch vs stream, idempotence, eval avant prompt...">${escapeHtml(w.designArch)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-designFailure">Défaillances, quarantaine &amp; observabilité</label>
            <textarea id="ws-designFailure" class="field-textarea" data-ws-field="designFailure" placeholder="Ce qui casse, comment l'opérateur le voit, logs/métriques">${escapeHtml(w.designFailure)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-designRollback">Rollback &amp; Kill switch</label>
            <textarea id="ws-designRollback" class="field-textarea" data-ws-field="designRollback" placeholder="Comment couper en < 1 min et revenir au mode manuel">${escapeHtml(w.designRollback)}</textarea>
          </div>
        </section>

        <section class="workshop-section">
          <div class="workshop-section-header">
            <span class="workshop-step-num">6</span>
            <strong>Mise en prod &amp; Risques</strong>
          </div>
          <div class="field-group">
            <label for="ws-prodMilestones">Jalons datés</label>
            <textarea id="ws-prodMilestones" class="field-textarea" data-ws-field="prodMilestones" placeholder="S1 / S2 / S3 : livrables vérifiables">${escapeHtml(w.prodMilestones)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-prodRisks">Risques &amp; propriétaire unique par risque</label>
            <textarea id="ws-prodRisks" class="field-textarea" data-ws-field="prodRisks" placeholder="Risque — Owner — Échéance">${escapeHtml(w.prodRisks)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-prodApprovers">Qui doit dire oui (Go / No-Go)</label>
            <input id="ws-prodApprovers" class="field-input" data-ws-field="prodApprovers" placeholder="RSSI, Lead Engineering client, Sponsor métier..." value="${escapeHtml(w.prodApprovers)}">
          </div>
        </section>
      </div>

      <section class="workshop-section">
        <div class="workshop-section-header">
          <span class="workshop-step-num">7</span>
          <strong>Retour plateforme vs dette custom assumée</strong>
        </div>
        <div class="workshop-grid">
          <div class="field-group">
            <label for="ws-platformCore">Ce qui revient dans le produit core (et preuve de récurrence)</label>
            <textarea id="ws-platformCore" class="field-textarea" data-ws-field="platformCore" placeholder="Briques généralisables, nombre de comptes touchés, jours FDE économisés...">${escapeHtml(w.platformCore)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-platformCustom">Ce qui reste custom (pourquoi, coût, plan de passation)</label>
            <textarea id="ws-platformCustom" class="field-textarea" data-ws-field="platformCustom" placeholder="Mapping spécifique, coût annuel estimé, propriétaire après passation...">${escapeHtml(w.platformCustom)}</textarea>
          </div>
        </div>
      </section>

      <section class="workshop-section">
        <div class="workshop-section-header">
          <span class="workshop-step-num">?</span>
          <strong>Registre Fait / Hypothèse / Inconnu</strong>
        </div>
        <div class="claim-row">
          <select id="ws-claim-type" class="field-select" aria-label="Type d'affirmation">
            <option value="fait">Fait</option>
            <option value="hypothese">Hypothèse</option>
            <option value="inconnu">Inconnu</option>
          </select>
          <input id="ws-claim-text" class="field-input" placeholder="Énoncé concret...">
          <input id="ws-claim-inv" class="field-input" placeholder="Ce qui l'invaliderait / date de vérification">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-ws-add-claim">Ajouter</button>
        </div>
        <div id="ws-claims-container">${renderWorkshopClaimsHtml()}</div>
      </section>

      <section class="workshop-section">
        <div class="workshop-section-header">
          <span class="workshop-step-num">4</span>
          <strong>Traduire sans diluer — 4 synthèses parties prenantes</strong>
        </div>
        <div class="workshop-grid">
          <div class="field-group">
            <label for="ws-stakeholderOperator">Opérateur (ce qui change dans la journée, rollback manuel)</label>
            <textarea id="ws-stakeholderOperator" class="field-textarea" data-ws-field="stakeholderOperator" placeholder="Concret, sans jargon architecture...">${escapeHtml(w.stakeholderOperator)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-stakeholderEng">Engineering client (contrats d'interface, ownership, runbooks)</label>
            <textarea id="ws-stakeholderEng" class="field-textarea" data-ws-field="stakeholderEng" placeholder="Schémas, SLO, alertes, ce qui est attendu d'eux...">${escapeHtml(w.stakeholderEng)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-stakeholderSecurity">Security / Legal (données touchées, rétention, blast radius)</label>
            <textarea id="ws-stakeholderSecurity" class="field-textarea" data-ws-field="stakeholderSecurity" placeholder="PII, ZDR, sous-traitants, RBAC, journal d'audit...">${escapeHtml(w.stakeholderSecurity)}</textarea>
          </div>
          <div class="field-group">
            <label for="ws-stakeholderExec">Exec (résultat, délai, risque résiduel, décision demandée — sans architecture)</label>
            <textarea id="ws-stakeholderExec" class="field-textarea" data-ws-field="stakeholderExec" placeholder="4 lignes max, décision attendue claire...">${escapeHtml(w.stakeholderExec)}</textarea>
          </div>
        </div>
      </section>
    `;
  }

  function buildWorkshopMarkdown() {
    const w = state.workshop;
    const val = (s) => (s && s.trim() ? s.trim() : "_À compléter_");
    const claimsMd = (w.claims || []).length
      ? w.claims
          .map((c) => `- **[${c.type.toUpperCase()}]** ${c.text}${c.invalidation ? ` _(Vérification / invalidation : ${c.invalidation})_` : ""}`)
          .join("\n")
      : "_Aucun élément enregistré._";

    return [
      `# Cadrage FDE — ${val(w.projectName)}`,
      "",
      "## 1. Contexte",
      `- **Opérateur & système de record :** ${val(w.contextOperator)}`,
      `- **Workflow actuel :** ${val(w.contextWorkflow)}`,
      `- **Contraintes (sécu, légal, dispo, délai) :** ${val(w.contextConstraints)}`,
      "",
      "## 2. Succès & Baseline",
      `- **Métrique opérationnelle :** ${val(w.successMetric)}`,
      `- **Baseline mesurée :** ${val(w.successBaseline)}`,
      `- **Seuil « assez bon pour déployer » :** ${val(w.successThreshold)}`,
      `- **Condition d'échec / arrêt :** ${val(w.successFail)}`,
      "",
      "## 3. Wedge",
      `- **DEDANS :** ${val(w.wedgeIn)}`,
      `- **DEHORS :** ${val(w.wedgeOut)}`,
      "",
      "## 4. Intégration",
      `- **Sources & qualité :** ${val(w.integrationSources)}`,
      `- **Identité, droits & effets de bord :** ${val(w.integrationAccess)}`,
      "",
      "## 5. Design déployable",
      `- **Architecture minimale & trade-offs :** ${val(w.designArch)}`,
      `- **Défaillances, quarantaine & observabilité :** ${val(w.designFailure)}`,
      `- **Rollback & kill switch :** ${val(w.designRollback)}`,
      "",
      "## 6. Mise en prod & Risques",
      `- **Jalons datés :** ${val(w.prodMilestones)}`,
      `- **Risques & propriétaires :** ${val(w.prodRisks)}`,
      `- **Approbations (Go / No-Go) :** ${val(w.prodApprovers)}`,
      "",
      "## 7. Retour plateforme vs custom",
      `- **Produit core :** ${val(w.platformCore)}`,
      `- **Custom assumé & coût :** ${val(w.platformCustom)}`,
      "",
      "## Registre Fait / Hypothèse / Inconnu",
      claimsMd,
      "",
      "## Traduction Parties Prenantes",
      `- **Opérateur :** ${val(w.stakeholderOperator)}`,
      `- **Engineering client :** ${val(w.stakeholderEng)}`,
      `- **Security / Legal :** ${val(w.stakeholderSecurity)}`,
      `- **Exec :** ${val(w.stakeholderExec)}`,
      ""
    ].join("\n");
  }

  function bindWorkshopEvents() {
    document.querySelectorAll("[data-ws-field]").forEach((el) => {
      el.addEventListener("input", () => {
        state.workshop[el.dataset.wsField] = el.value;
        saveState();
        const guardrailsEl = document.getElementById("workshop-guardrails");
        if (guardrailsEl) guardrailsEl.innerHTML = renderWorkshopGuardrailsHtml();
      });
    });

    const addClaimBtn = document.getElementById("btn-ws-add-claim");
    if (addClaimBtn) {
      addClaimBtn.addEventListener("click", () => {
        const typeEl = document.getElementById("ws-claim-type");
        const textEl = document.getElementById("ws-claim-text");
        const invEl = document.getElementById("ws-claim-inv");
        const text = (textEl.value || "").trim();
        if (!text) {
          showToast("Saisissez un énoncé avant d'ajouter.");
          return;
        }
        state.workshop.claims.push({
          type: typeEl.value,
          text,
          invalidation: (invEl.value || "").trim()
        });
        textEl.value = "";
        invEl.value = "";
        saveState();
        const cont = document.getElementById("ws-claims-container");
        if (cont) {
          cont.innerHTML = renderWorkshopClaimsHtml();
          bindClaimDeleteButtons();
        }
      });
    }

    function bindClaimDeleteButtons() {
      document.querySelectorAll("[data-del-claim]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.delClaim);
          state.workshop.claims.splice(idx, 1);
          saveState();
          const cont = document.getElementById("ws-claims-container");
          if (cont) {
            cont.innerHTML = renderWorkshopClaimsHtml();
            bindClaimDeleteButtons();
          }
        });
      });
    }
    bindClaimDeleteButtons();

    const btnExample = document.getElementById("btn-ws-example");
    if (btnExample) {
      btnExample.addEventListener("click", () => {
        state.workshop = structuredClone(EXAMPLE_WORKSHOP);
        saveState();
        render();
        showToast("Exemple terrain chargé.");
      });
    }

    const btnClear = document.getElementById("btn-ws-clear");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        state.workshop = structuredClone(DEFAULT_WORKSHOP);
        saveState();
        render();
        showToast("Atelier vidé.");
      });
    }

    const btnCopy = document.getElementById("btn-ws-copy-md");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const md = buildWorkshopMarkdown();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(md)
            .then(() => showToast("Cadrage copié en Markdown."))
            .catch(() => showToast("Copie impossible : utilisez Télécharger .md."));
        } else {
          showToast("Presse-papiers indisponible : utilisez Télécharger .md.");
        }
      });
    }

    const btnDownload = document.getElementById("btn-ws-download-md");
    if (btnDownload) {
      btnDownload.addEventListener("click", () => {
        const md = buildWorkshopMarkdown();
        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cadrage-fde.md";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Fichier cadrage-fde.md téléchargé.");
      });
    }
  }

  // ---- Export / Import / Reset ----
  function exportJson() {
    state.schemaVersion = SCHEMA_VERSION;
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
    if (file.size > 2 * 1024 * 1024) {
      showToast("Fichier trop volumineux (max 2 Mo).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const validated = sanitizeState(parsed);
        if (!validated) throw new Error("Schéma invalide");
        state = validated;
        saveState();
        render();
        showToast("Progression importée et validée.");
      } catch (e) {
        showToast("Fichier JSON invalide ou corrompu.");
      }
    };
    reader.readAsText(file);
  }

  // ---- Bootstrap ----
  function init() {
    const homeBtn = document.getElementById("btn-home");
    if (homeBtn) {
      homeBtn.addEventListener("click", () => switchView("home"));
    }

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
    const closeModal = () => modal.classList.add("hidden");

    document.getElementById("btn-open-reset").addEventListener("click", () => {
      modal.classList.remove("hidden");
    });
    document.getElementById("btn-cancel-reset").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });

    document.getElementById("btn-confirm-reset").addEventListener("click", () => {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      closeModal();
      render();
      showToast("Progression réinitialisée.");
    });

    window.addEventListener("hashchange", () => {
      applyHashFromLocation();
      render();
    });

    applyHashFromLocation();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
