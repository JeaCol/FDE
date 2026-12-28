# Académie FDE

Application web statique (HTML + CSS + JS pur, zéro dépendance externe) dédiée à la formation et à la montée en compétences sur le rôle de Forward Deployed Engineer (FDE).

## Structure

- `index.html` : point d'entrée HTML (prêt pour GitHub Pages).
- `css/styles.css` : mise en page responsive et composants UI.
- `js/data.js` : contenus des 3 formations (13 modules), 3 QCM commentés, 3 cas pratiques et catalogue de 22 outils FDE.
- `js/app.js` : logique applicative, tableau de bord, filtres, persistance `localStorage`, export/import JSON et modale de réinitialisation.

## Déploiement sur GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit: Académie FDE"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/fde-academy.git
git push -u origin main
```

Dans GitHub : **Settings > Pages > Source : Deploy from a branch (`main` / `/root`)**.
