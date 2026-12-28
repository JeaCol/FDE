# Contribuer à Académie FDE

Merci de votre intérêt pour **Académie FDE** ! Ce projet vise à proposer un référentiel de formation clair, concret et sans friction pour le rôle de *Forward Deployed Engineer (FDE)*.

## Principes du projet

- **Zéro dépendance externe** : l'application doit rester un site statique pur (HTML, CSS, JS vanilla) déployable directement sur GitHub Pages sans étape de build.
- **Orientation terrain** : les contenus privilégient les réalités de production (données imparfaites, IAM/SSO, observabilité, arbitrages produit) plutôt que la théorie abstraite.
- **Clarté et accessibilité** : interface sobre, responsive et utilisable au clavier.

## Types de contributions bienvenues

- **Contenu pédagogique** (`js/data.js`) : enrichissement de modules, nouveaux QCM commentés, amélioration des cas pratiques ou ajout d'outils au catalogue terrain.
- **Corrections & UX** (`index.html`, `css/styles.css`, `js/app.js`) : accessibilité, ergonomie mobile, lisibilité, corrections de bugs.
- **Documentation** (`README.md`, `CHANGELOG.md`) : clarifications, exemples, améliorations rédactionnelles.

## Workflow de contribution

1. **Forkez** le dépôt et créez une branche dédiée depuis `main` :
   ```bash
   git checkout -b feat/nom-de-votre-contribution
   ```
2. **Effectuez vos modifications** en respectant les règles de formatage définies dans `.editorconfig` (2 espaces, UTF-8, LF).
3. **Validez localement** la syntaxe et l'intégrité des données :
   ```bash
   node scripts/validate.js
   ```
4. **Testez dans le navigateur** en lançant un serveur statique local :
   ```bash
   python -m http.server 8080
   ```
5. **Ouvrez une Pull Request** en remplissant le modèle fourni et en expliquant le contexte de votre changement.

## Structure des données (`js/data.js`)

Avant de soumettre une modification dans `js/data.js`, vérifiez que :
- Chaque `id` (formation, module, question, outil) est unique.
- Chaque question de QCM possède un index `answer` valide dans `options` et une `explanation` pédagogique.
- Chaque outil du catalogue possède une `category` cohérente avec les catégories existantes.

Le script `node scripts/validate.js` contrôle automatiquement ces invariants ainsi que la CI GitHub Actions.
