# pedagogical-site-generator

Skill Claude Code de génération automatique de sites web pédagogiques sur des notions d'informatique
(listes chaînées, piles, files, arbres binaires de recherche, interfaces, récursivité…).

Projet universitaire — L2 MIAGE, Université Paris Nanterre.

> **État : phase 1 (fondations).** Le skill n'est pas encore écrit ; aucune expérimentation n'a été menée.

## Objectif

À partir d'une notion fournie par l'utilisateur, le skill génère un site statique proposant
des explications progressives, des illustrations, des exemples de code commentés et des exercices corrigés,
avec une attention particulière à la qualité pédagogique, à l'exactitude scientifique et à l'ergonomie.

## Organisation du dépôt

| Dossier | Contenu | État |
|---|---|---|
| `.claude/skills/generating-pedagogical-sites/` | Le skill (livrable principal) | en construction : socle graphique (phase 3) |
| `documentation/` | Cahier des charges, protocole, grille d'évaluation, environnement, journal de bord | en place |
| `documentation/decisions/` | Fiches de décision (ADR) | en place |
| `experiments/` | Une expérimentation = un dossier (prompt exact, métadonnées, site brut, évaluation) | structure en place |
| `tests/socle/` | Démonstration du socle (`demo.html`), comparaison avec le prototype (`comparer.py`), tests de la carte (`tester_carte.mjs`), site de démonstration (`site/`) tests du parcours (`tester_parcours.mjs`), notions de test (`simulation/`) comparaison du moteur de simulation à GCC (`tester_moteur.mjs`), site de démonstration des laboratoires et des défis (`activites/`) et ses tests (`tester_activites.mjs`), avec leurs résultats | en place |
| `docs/` | Sites retenus, publiés avec GitHub Pages | phase 7 |
| `rapport/` | Rapport universitaire | phase 8 |

## Documents de référence

- [Cahier des charges](documentation/cahier-des-charges.md)
- [Protocole expérimental](documentation/protocole-experimental.md)
- [Grille d'évaluation](documentation/grille-evaluation.md)
- [Environnement de travail](documentation/environnement.md)
- [Journal de bord](documentation/journal-de-bord.md)
- [Synthèse de la baseline v0](documentation/synthese-baseline-v0.md)
- [Spécifications du skill V1](documentation/specifications-v1.md)
- [Conception artistique](documentation/conception-artistique/README.md)
- [Demandes adressées à l'IA pendant la conception](documentation/prompts-conception.md)
- [Décisions (ADR)](documentation/decisions/README.md)
- [Expérimentations](experiments/README.md)

## Prérequis (Windows)

- Claude Code (application Claude Desktop ou CLI)
- Python 3.13, GCC (MinGW-w64 / WinLibs), JDK 21 — détails et versions dans [environnement.md](documentation/environnement.md)

## Utilisation

Sera documentée avec la première version du skill (phase 3).
