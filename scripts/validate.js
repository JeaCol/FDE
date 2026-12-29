#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

// 1. Check required files exist
const requiredFiles = [
  "index.html",
  "css/styles.css",
  "js/data.js",
  "js/app.js",
  "favicon.svg",
  "README.md",
  "LICENSE"
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full), `Fichier requis manquant : ${rel}`);
}

// 2. Syntax check JS files
for (const jsFile of ["js/data.js", "js/app.js"]) {
  const code = fs.readFileSync(path.join(root, jsFile), "utf8");
  try {
    new vm.Script(code, { filename: jsFile });
  } catch (err) {
    errors.push(`Erreur de syntaxe dans ${jsFile} : ${err.message}`);
  }
}

// 3. Load and validate FDE_DATA integrity
const sandbox = { window: {} };
const dataCode = fs.readFileSync(path.join(root, "js/data.js"), "utf8");
vm.runInNewContext(dataCode, sandbox, { filename: "js/data.js" });

const data = sandbox.window.FDE_DATA;
assert(data && typeof data === "object", "window.FDE_DATA doit être défini.");

if (data) {
  assert(Array.isArray(data.courses) && data.courses.length > 0, "FDE_DATA.courses doit être un tableau non vide.");
  assert(Array.isArray(data.tools) && data.tools.length > 0, "FDE_DATA.tools doit être un tableau non vide.");

  const toolIds = new Set();
  for (const tool of data.tools || []) {
    assert(tool.id && !toolIds.has(tool.id), `ID d'outil manquant ou dupliqué : ${tool.id}`);
    toolIds.add(tool.id);
    for (const field of ["name", "category", "role", "when", "pitfall"]) {
      assert(
        typeof tool[field] === "string" && tool[field].trim().length > 0,
        `Outil ${tool.id} : champ "${field}" manquant ou vide.`
      );
    }
    if (tool.guide !== undefined) {
      assert(Array.isArray(tool.guide) && tool.guide.length > 0, `Outil ${tool.id} : guide invalide.`);
      for (const blk of tool.guide || []) {
        assert(blk.heading && Array.isArray(blk.paragraphs) && blk.paragraphs.length > 0, `Outil ${tool.id} : bloc guide incomplet.`);
      }
    }
  }

  const courseIds = new Set();
  const moduleIds = new Set();
  const quizIds = new Set();

  for (const course of data.courses || []) {
    assert(course.id && !courseIds.has(course.id), `ID de formation manquant ou dupliqué : ${course.id}`);
    courseIds.add(course.id);

    assert(Array.isArray(course.modules) && course.modules.length > 0, `Formation ${course.id} : aucun module.`);
    for (const mod of course.modules || []) {
      assert(mod.id && !moduleIds.has(mod.id), `ID de module manquant ou dupliqué : ${mod.id}`);
      moduleIds.add(mod.id);
      assert(mod.title && mod.code, `Module ${mod.id} : code ou titre manquant.`);
      if (mod.tools !== undefined) {
        assert(Array.isArray(mod.tools), `Module ${mod.id} : tools doit être un tableau.`);
        for (const refId of mod.tools || []) {
          assert(toolIds.has(refId), `Module ${mod.id} : référence outil inconnue (${refId}).`);
        }
      }
      if (mod.sections !== undefined) {
        assert(Array.isArray(mod.sections), `Module ${mod.id} : sections doit être un tableau.`);
        for (const sec of mod.sections || []) {
          assert(sec.heading && Array.isArray(sec.paragraphs) && sec.paragraphs.length > 0, `Module ${mod.id} : sous-section incomplète.`);
        }
      }
    }

    assert(Array.isArray(course.quiz) && course.quiz.length > 0, `Formation ${course.id} : aucun QCM.`);
    for (const q of course.quiz || []) {
      assert(q.id && !quizIds.has(q.id), `ID de question manquant ou dupliqué : ${q.id}`);
      quizIds.add(q.id);
      assert(Array.isArray(q.options) && q.options.length >= 2, `Question ${q.id} : moins de 2 options.`);
      assert(
        Number.isInteger(q.answer) && q.answer >= 0 && q.answer < (q.options || []).length,
        `Question ${q.id} : index answer (${q.answer}) hors bornes.`
      );
      assert(typeof q.explanation === "string" && q.explanation.trim().length > 0, `Question ${q.id} : explication manquante.`);
    }

    const cs = course.caseStudy;
    assert(cs && cs.title, `Formation ${course.id} : cas pratique manquant.`);
    if (cs) {
      if (cs.type === "role_matrix") {
        const roles = new Set(cs.roles || []);
        assert(Array.isArray(cs.scenarios) && cs.scenarios.length > 0, `Cas ${course.id} : aucun scénario.`);
        for (const s of cs.scenarios || []) {
          assert(roles.has(s.expected), `Cas ${course.id} scénario ${s.id} : rôle attendu invalide (${s.expected}).`);
        }
      } else if (cs.type === "causal_audit") {
        assert(Array.isArray(cs.steps) && cs.steps.length > 0, `Cas ${course.id} : aucune étape.`);
        for (const st of cs.steps || []) {
          assert(
            Number.isInteger(st.expected) && st.expected >= 0 && st.expected < (st.options || []).length,
            `Cas ${course.id} étape ${st.id} : index expected hors bornes.`
          );
        }
      } else if (cs.type === "capstone") {
        assert(Array.isArray(cs.acts) && cs.acts.length > 0, `Cas ${course.id} : aucun acte.`);
        for (const act of cs.acts || []) {
          assert(
            Number.isInteger(act.expected) && act.expected >= 0 && act.expected < (act.options || []).length,
            `Cas ${course.id} acte ${act.id} : index expected hors bornes.`
          );
        }
      }
    }
  }

  // 4. Verify index.html references existing local assets
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const asset of ["css/styles.css", "js/data.js", "js/app.js", "favicon.svg"]) {
    assert(html.includes(asset), `index.html ne référence pas ${asset}.`);
  }

  if (errors.length === 0) {
    console.log(
      `OK — ${data.courses.length} formations, ${moduleIds.size} modules, ${quizIds.size} questions QCM, ${data.tools.length} outils validés.`
    );
  }
}

if (errors.length > 0) {
  console.error("Validation échouée :");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}
