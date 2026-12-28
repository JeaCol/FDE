# Politique de sécurité

## Périmètre

**Académie FDE** est une application web 100 % statique exécutée côté client dans le navigateur :
- Aucun backend, aucune base de données distante, aucune collecte de télémétrie.
- La progression est stockée uniquement en local via `localStorage` et exportée/importée manuellement au format JSON.

## Signaler une vulnérabilité

Si vous identifiez une faille de sécurité (par exemple une injection XSS lors de l'import JSON ou un problème dans les workflows GitHub Actions) :

1. **N'ouvrez pas d'issue publique** détaillant l'exploitation.
2. Utilisez l'onglet **Security > Advisories > Report a vulnerability** sur GitHub si activé, ou contactez directement le mainteneur via son profil GitHub.
3. Décrivez les étapes de reproduction et l'impact estimé. Un accusé de réception sera apporté dans les meilleurs délais.
