# Académie FDE

[![CI](https://github.com/JeaCol/FDE/actions/workflows/ci.yml/badge.svg)](https://github.com/JeaCol/FDE/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/JeaCol/FDE/actions/workflows/pages.yml/badge.svg)](https://github.com/JeaCol/FDE/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1d4ed8.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-15803d.svg)](#architecture)

Application web interactive dédiée à la formation et à la montée en compétences sur le rôle de **Forward Deployed Engineer (FDE)** — construite en **HTML, CSS et JavaScript vanilla**, sans aucune dépendance externe ni étape de build.

> **Démo en ligne :** [jeacol.github.io/FDE](https://jeacol.github.io/FDE/) *(une fois GitHub Pages activé sur la branche `main`)*

---

## Programme pédagogique

| Parcours | Intitulé | Format indicatif | Contenu |
| :--- | :--- | :--- | :--- |
| **F1** | Situer le FDE dans le paysage IT | 1 journée (7 h) | 3 modules · 5 questions QCM · 1 cas pratique (frontières des rôles) |
| **F2** | Les tâches du FDE et leurs connexions | 3 jours (21 h) | 4 modules · 5 questions QCM · 1 cas pratique (boucle couplée) |
| **F3** | Parcours complet — De zéro à FDE sénior | 12 semaines + terrain | 6 modules · 6 questions QCM · 1 cas pratique (scénario multi-actes) |
| **Catalogue** | Référentiel d'outils terrain | Continu | 22 outils répartis en 6 catégories avec suivi de maîtrise |

### Catégories du catalogue d'outils
- **Intégration & API**
- **Données & Qualité**
- **Observabilité & Prod**
- **IA, Evals & Agents**
- **Sécurité & IAM**
- **Delivery & Parties prenantes**

---

## Fonctionnalités

- **Tableau de bord de progression** : suivi pondéré par formation (60 % modules, 20 % QCM, 20 % cas pratique) et calcul automatique du niveau de maturité FDE.
- **Validation des acquis** : QCM commentés avec correction détaillée et cas pratiques contextualisés.
- **Catalogue interactif** : recherche temps réel, filtrage par catégorie et suivi individuel (*À découvrir*, *En cours*, *Maîtrisé*).
- **100 % local & portable** : sauvegarde automatique dans `localStorage`, export/import JSON de la progression et réinitialisation sécurisée par modale.
- **Responsive & sobre** : interface pensée pour la lecture longue sur desktop comme sur mobile.

---

## Démarrage rapide

Aucune installation requise. Vous pouvez ouvrir `index.html` directement dans un navigateur ou lancer un serveur statique local :

```bash
# Cloner le dépôt
git clone https://github.com/JeaCol/FDE.git
cd FDE

# Option 1 : Python
python -m http.server 8080

# Option 2 : Node.js
npx serve .
```

Puis ouvrez `http://localhost:8080`.

### Vérifier l'intégrité du projet

Un script Node.js sans dépendance contrôle la syntaxe JavaScript, la présence des assets et la cohérence des données pédagogiques (`js/data.js`) :

```bash
node scripts/validate.js
```

---

## Architecture

```text
.
├── index.html                  # Point d'entrée HTML, métadonnées SEO/OG et layout principal
├── favicon.svg                 # Icône vectorielle FDE
├── css/
│   └── styles.css              # Design system (variables CSS), layout responsive et composants
├── js/
│   ├── data.js                 # Référentiel complet (3 formations, 13 modules, QCM, cas, 22 outils)
│   └── app.js                  # Rendu dynamique, filtres, état localStorage, export/import JSON
├── scripts/
│   └── validate.js             # Validation de syntaxe et d'intégrité des données (CI)
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Validation automatique sur push et Pull Request
│   │   └── pages.yml           # Déploiement automatique sur GitHub Pages
│   ├── ISSUE_TEMPLATE/         # Modèles de tickets (bug & suggestion de contenu)
│   └── pull_request_template.md
├── CONTRIBUTING.md             # Guide de contribution
├── CHANGELOG.md                # Historique des versions
├── SECURITY.md                 # Politique de sécurité
└── LICENSE                     # Licence MIT
```

---

## Déploiement sur GitHub Pages

Le dépôt inclut un workflow GitHub Actions dédié (`.github/workflows/pages.yml`) qui valide puis publie automatiquement le site à chaque push sur `main`.

Pour l'activer dans GitHub :
1. Ouvrez **Settings > Pages**.
2. Sous **Build and deployment > Source**, sélectionnez **GitHub Actions**.

---

## Contribuer & Licence

Les contributions (nouveaux modules, questions QCM, outils FDE, améliorations UX) sont les bienvenues — consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour le workflow et les conventions.

Distribué sous licence **MIT** — voir [LICENSE](LICENSE).
