# ADR-002 — Sites statiques HTML/CSS/JS sans dépendance

- Statut : acceptée
- Date : 17/12/2026
- Origine : choix de conception [C], au service de la robustesse et de l'ergonomie [E]

## Contexte

Les sites générés doivent être fiables, consultables par l'enseignant sans installation, et publiables sur GitHub Pages. Chaque dépendance (framework, CDN, étape de compilation) est une cause d'échec supplémentaire que l'IA peut mal configurer.

## Décision

- Chaque site est un dossier autonome : HTML, CSS et JavaScript natifs, ouvrable par double-clic.
- Illustrations en SVG intégré, avec texte alternatif.
- Aucune ressource externe (ni CDN, ni police distante) ; aucune étape de compilation.
- Le contenu principal reste lisible sans JavaScript ; le JavaScript n'ajoute que de l'interactivité.

## Options écartées

- **React, Vue, Vite** : compilation et dépendances npm, disproportionnées pour des pages de cours.
- **Générateurs de sites (Hugo, Jekyll)** : outil supplémentaire à installer.
- **Bibliothèques par CDN (highlight.js, D3)** : site inutilisable hors ligne ; à reconsidérer seulement si un besoin est démontré.
- **Images générées par IA** : inexactes pour des schémas de structures de données.

## Conséquences

- Vérification automatique simple (analyse HTML avec la bibliothèque standard Python).
- Coloration syntaxique et visualisations à écrire en CSS/JS natif ; pour les animations (v2), un composant générique fourni par le skill évitera que l'IA réécrive ce code à chaque site.
