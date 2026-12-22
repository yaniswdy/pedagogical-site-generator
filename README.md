# pedagogical-site-generator

Skill Claude Code de génération automatique de sites web pédagogiques sur des notions d'informatique
(listes chaînées, piles, files, arbres binaires de recherche, interfaces, récursivité…).

Projet universitaire — L2 MIAGE, Université Paris Nanterre.

> **État : phase 3.** Le skill V1 est écrit et ses scripts sont testés. Aucune génération V1 n'a encore été lancée.

## Objectif

À partir d'une notion fournie par l'utilisateur, le skill génère un site statique proposant
des explications progressives, des illustrations, des exemples de code commentés et des exercices corrigés,
avec une attention particulière à la qualité pédagogique, à l'exactitude scientifique et à l'ergonomie.

## Organisation du dépôt

| Dossier | Contenu | État |
|---|---|---|
| `.claude/skills/generating-pedagogical-sites/` | Le skill (livrable principal) | V1 écrit : `SKILL.md`, références, socle, modèles, scripts de préparation et de vérification |
| `documentation/` | Cahier des charges, protocole, grille d'évaluation, environnement, journal de bord | en place |
| `documentation/decisions/` | Fiches de décision (ADR) | en place |
| `experiments/` | Une expérimentation = un dossier (prompt exact, métadonnées, site brut, évaluation) | structure en place |
| `tests/socle/` | Démonstration du socle (`demo.html`), comparaison avec le prototype (`comparer.py`), tests de la carte (`tester_carte.mjs`), site de démonstration (`site/`) tests du parcours (`tester_parcours.mjs`), notions de test (`simulation/`) comparaison du moteur de simulation à GCC (`tester_moteur.mjs`), site de démonstration des laboratoires et des défis (`activites/`) et ses tests (`tester_activites.mjs`), avec leurs résultats | en place |
| `tests/skill/` | Site d'essai sur une notion neutre (`site-essai/`) et test des scripts du skill (`tester_skill.py`) : portabilité, site d'essai sans erreur, détection de 15 défauts injectés ; résultats dans `resultats.md` | en place |
| `docs/` | Sites retenus, publiés avec GitHub Pages | phase 7 |
| `rapport/` | Rapport universitaire | phase 8 |

## Documents de référence

- [Cahier des charges](documentation/cahier-des-charges.md)
- [Protocole expérimental](documentation/protocole-experimental.md)
- [Grille d'évaluation](documentation/grille-evaluation.md)
- [Grille complémentaire V1](documentation/grille-complementaire-v1.md) (essais V1 seulement, hors comparaison avec la baseline)
- [Environnement de travail](documentation/environnement.md)
- [Journal de bord](documentation/journal-de-bord.md)
- [Synthèse de la baseline v0](documentation/synthese-baseline-v0.md)
- [Synthèse comparative finale](documentation/synthese-finale.md)
- [Spécifications du skill V1](documentation/specifications-v1.md)
- [Conception artistique](documentation/conception-artistique/README.md)
- [Demandes adressées à l'IA pendant la conception](documentation/prompts-conception.md)
- [Décisions (ADR)](documentation/decisions/README.md)
- [Expérimentations](experiments/README.md)

## Prérequis (Windows)

- Claude Code (application Claude Desktop ou CLI)
- Python 3.13, GCC (MinGW-w64 / WinLibs), JDK 21 — détails et versions dans [environnement.md](documentation/environnement.md)

## Utilisation

Dans Claude Code, depuis le dossier où créer le site, demander par exemple : « Génère un site pédagogique sur <notion>, niveau L2 ». Le skill crée `<slug-de-la-notion>/`, vérifie le C avec GCC et le site avec un navigateur s'il en trouve un, puis rend compte des vérifications faites et non faites. Processus : [SKILL.md](.claude/skills/generating-pedagogical-sites/SKILL.md).
