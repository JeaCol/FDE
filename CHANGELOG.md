# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

Le format s'inspire de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et ce projet suit le [Gestionnaire sémantique de version](https://semver.org/lang/fr/).

## [Non publié]

### Ajouté
- Standards du dépôt open-source (`LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `.gitignore`, `.editorconfig`, `.nojekyll`).
- Pipeline CI GitHub Actions (`.github/workflows/ci.yml`) et déploiement automatique GitHub Pages (`.github/workflows/pages.yml`).
- Script de validation d'intégrité des données (`scripts/validate.js`).
- Templates d'issues et de Pull Requests (`.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`).
- Favicon SVG (`favicon.svg`) et métadonnées SEO / Open Graph dans `index.html`.

## [1.0.0] - 2026-12-28

### Ajouté
- Application web statique **Académie FDE** (HTML + CSS + JS vanilla, zéro dépendance).
- 3 parcours de formation complets (13 modules au total) :
  - **F1** : Situer le FDE dans le paysage IT (3 modules, 5 questions QCM, 1 cas pratique).
  - **F2** : Les tâches du FDE et leurs connexions (4 modules, 5 questions QCM, 1 cas pratique).
  - **F3** : Parcours complet — De zéro à FDE sénior (6 modules, 6 questions QCM, 1 cas pratique).
- Catalogue terrain de 22 outils FDE répartis en 6 catégories avec recherche, filtres et suivi de maîtrise.
- Tableau de bord avec calcul de maturité, persistance `localStorage`, export/import JSON et modale de réinitialisation.
