# pedagogical-site-generator

**▶ [Voir la démonstration en ligne](https://yaniswdy.github.io/pedagogical-site-generator/)** · **[Lire le rapport (PDF)](rapport/rapport-projet.pdf)** · **[Télécharger le skill V2.1 (zip)](https://github.com/yaniswdy/pedagogical-site-generator/raw/main/rapport/annexes-numeriques/skill-v2.1.zip)**

Ouvrir directement un cours : [les arbres binaires de recherche](https://yaniswdy.github.io/pedagogical-site-generator/arbres-binaires-de-recherche/) · [les tables de hachage](https://yaniswdy.github.io/pedagogical-site-generator/tables-de-hachage/)

Un skill Claude Code qui génère un site web pédagogique complet sur une notion d'informatique enseignée en C : listes chaînées, piles, files, arbres binaires de recherche, récursivité…

Projet universitaire, L2 MIAGE, Université Paris Nanterre. Version livrée : **skill V2.1** (tag `skill-v2.1`), figée.

**Pour l'installer et s'en servir : [guide d'utilisation](documentation/guide-utilisation.md).**

![Carte de progression du site généré sur les arbres binaires de recherche](experiments/EXP-014_v2.1_abr/captures/1280-index.png)

## Objectifs

- Produire, à partir d'une simple notion, un site avec des explications progressives, des illustrations, du code commenté et des exercices corrigés.
- Obtenir un contenu exact, un code C qui compile et une navigation claire.
- Mesurer ce que le skill apporte réellement, en comparant des sites générés sans lui et avec lui.

## Fonctionnalités

Pour chaque notion, le skill écrit un site statique de 3 à 10 chapitres. Le site s'ouvre par double-clic et fonctionne hors ligne.

- **Carte de progression** : chaque chapitre est un niveau. Réussir son défi ouvre le suivant. Un mode « Révision libre » ouvre tout.
- **Cours** : objectifs, prérequis, explications, figures SVG, erreurs fréquentes.
- **Laboratoires** : on agit sur la structure de données et on voit le dessin et le programme C changer.
- **Code pas à pas** : un moteur rejoue un petit sous-ensemble du C dans la page. C'est une simulation, pas une compilation.
- **Exercices et défis** : indices, vérification des réponses et corrections détaillées.
- **Vérifications** : les programmes sont compilés et exécutés avec GCC, et les pages sont contrôlées dans un navigateur. Ce qui n'a pas pu être vérifié est signalé.

Le contenu de programmation est exclusivement en C. Le skill refuse les notions hors informatique.

## Captures

Images des sites générés par le skill V2.1, archivées avec leurs essais.

| Laboratoire : insérer dans un arbre | Code exécuté pas à pas |
|---|---|
| ![Laboratoire d'insertion dans un arbre binaire de recherche](experiments/EXP-014_v2.1_abr/captures/labo-03-insertion-cinq-cles.png) | ![Programme C exécuté pas à pas, avec l'arbre et les variables](experiments/EXP-014_v2.1_abr/captures/y2-02-recherche-pas9.png) |

| Défi réussi, niveau suivant débloqué | Carte à 375 px de large |
|---|---|
| ![Défi réussi sur l'insertion dans un arbre](experiments/EXP-014_v2.1_abr/captures/r-defi-3.png) | <img src="experiments/EXP-015_v2.1_tables-hachage/captures/375-index.png" alt="Carte du site sur les tables de hachage, en largeur mobile" width="260"> |

## Démonstrations

La [page de démonstration](https://yaniswdy.github.io/pedagogical-site-generator/) est publiée avec GitHub Pages, à partir du dossier `docs/`. Elle donne accès aux deux cours. Hors ligne, cloner le dépôt et ouvrir `docs/index.html`.

| Cours en ligne | Skill | Dossier | Essai d'origine |
|---|---|---|---|
| [Les arbres binaires de recherche](https://yaniswdy.github.io/pedagogical-site-generator/arbres-binaires-de-recherche/) | V2.1 | `docs/arbres-binaires-de-recherche/` | [EXP-014](experiments/EXP-014_v2.1_abr/evaluation.md) |
| [Les tables de hachage](https://yaniswdy.github.io/pedagogical-site-generator/tables-de-hachage/) | V2.1 | `docs/tables-de-hachage/` | [EXP-015](experiments/EXP-015_v2.1_tables-hachage/evaluation.md) |

Les cours sont ceux des essais, avec les défauts relevés dans leur évaluation. Seule différence : les numéros d'essais ont été retirés de quelques commentaires du code. Les originaux restent dans `experiments/`.

## Architecture du dépôt

| Dossier | Contenu |
|---|---|
| [`.claude/skills/generating-pedagogical-sites/`](.claude/skills/generating-pedagogical-sites/SKILL.md) | Le skill : `SKILL.md` (processus), `references/` (consignes détaillées), `assets/` (socle graphique et interactif, modèles de pages), `scripts/` (préparation et vérifications), `CHANGELOG.md` |
| [`documentation/`](documentation/) | Guide, cahier des charges, protocole, grilles, synthèses, décisions, conception artistique, journal de bord |
| [`experiments/`](experiments/README.md) | Un dossier par essai : prompt exact, conditions, site brut, preuves, évaluation |
| [`docs/`](docs/) | Démonstrations publiées avec GitHub Pages : page d'accueil et deux cours |
| [`rapport/`](rapport/) | [Rapport universitaire (PDF)](rapport/rapport-projet.pdf), ses [sources LaTeX](rapport/latex/) et ses [annexes numériques](rapport/annexes-numeriques/) |
| [`tests/`](tests/) | `socle/` : tests de la carte, du parcours, du moteur et des activités ; `skill/` : tests des scripts du skill |
| [`outils/`](outils/) | Outils communs d'évaluation |

## Étapes de conception

1. **Cadrage (17 et 18/12/2026)** : cahier des charges, [protocole](documentation/protocole-experimental.md) et [grille d'évaluation](documentation/grille-evaluation.md), fixés avant les essais.
2. **Baseline (18/12)** : cinq sites générés sans skill (EXP-001 à 005), pour savoir [ce qu'il fallait améliorer](documentation/synthese-baseline-v0.md). Le langage C exclusif est décidé pendant cette étape ([ADR-008](documentation/decisions/ADR-008-langage-c-exclusif.md)).
3. **Conception (18 au 21/12)** : [spécifications](documentation/specifications-v1.md), [direction artistique](documentation/conception-artistique/README.md) avec Claude Design, puis socle : carte, progression, moteur de simulation, laboratoires et défis.
4. **Skill V1.0 et V1.1 (21/12)** : premier essai sur les piles (EXP-006), corrections, puis trois essais (EXP-007 à 009).
5. **Skill V2.0 (21 et 22/12)** : quatre essais (EXP-010 à 013), dont deux notions nouvelles.
6. **Skill V2.1 (22/12)** : corrections des défauts récurrents, deux essais (EXP-014 et 015), gel du skill, puis deux essais de robustesse (EXP-016 et 017).

Le détail est dans le [journal de bord](documentation/journal-de-bord.md) et le [CHANGELOG du skill](.claude/skills/generating-pedagogical-sites/CHANGELOG.md).

## Résultats des 17 expérimentations

### Avec et sans skill, sur cinq notions

| Critère | Sans skill | Avec skill |
|---|---|---|
| Langage C (G5) | 5/15 | 15/15 |
| Ergonomie (U) | 47/75 | 65/75 |
| Pédagogie (P) | 70/75 | 75/75 |
| Exactitude scientifique (S) | 58/60 | 59/60 |
| Code (C) | 58/60 | 60/60 |
| Technique (T) | 58/60 | 60/60 |
| Erreurs bloquantes | 1 | 1 |

Notions : piles, listes chaînées, récursivité, arbres binaires de recherche, interfaces. Pour chaque notion, l'essai avec skill est celui de la version la plus récente testée sur elle : V1.1 (EXP-007 à 009), V2.0 (EXP-011) ou V2.1 (EXP-014).

### Les 17 essais

| Essai | Version | Notion | U (/15) | S (/12) | Erreurs bloquantes |
|---|---|---|---|---|---|
| [001](experiments/EXP-001_v0_piles/evaluation.md) | sans skill | piles | 11 | 12 | 0 |
| [002](experiments/EXP-002_v0_listes-chainees/evaluation.md) | sans skill | listes chaînées | 9 | 12 | 0 |
| [003](experiments/EXP-003_v0_recursivite/evaluation.md) | sans skill | récursivité | 9 | 12 | 0 |
| [004](experiments/EXP-004_v0_abr/evaluation.md) | sans skill | arbres binaires de recherche | 8 | 11 | 1 |
| [005](experiments/EXP-005_v0_interfaces/evaluation.md) | sans skill | interfaces | 10 | 11 | 0 |
| [006](experiments/EXP-006_v1_piles/evaluation.md) | V1.0 | piles | 10 | 12 | 1 |
| [007](experiments/EXP-007_v1.1_piles/evaluation.md) | V1.1 | piles | 13 | 11 | 0 |
| [008](experiments/EXP-008_v1.1_listes-chainees/evaluation.md) | V1.1 | listes chaînées | 12 | 12 | 0 |
| [009](experiments/EXP-009_v1.1_recursivite/evaluation.md) | V1.1 | récursivité | 12 | 12 | 0 |
| [010](experiments/EXP-010_v2.0_abr/evaluation.md) | V2.0 | arbres binaires de recherche | 14 | 12 | 0 |
| [011](experiments/EXP-011_v2.0_interfaces/evaluation.md) | V2.0 | interfaces | 14 | 12 | 1 |
| [012](experiments/EXP-012_v2.0_files/evaluation.md) | V2.0 | files | 14 | 12 | 0 |
| [013](experiments/EXP-013_v2.0_tables-hachage/evaluation.md) | V2.0 | tables de hachage | 13 | 12 | 1 |
| [014](experiments/EXP-014_v2.1_abr/evaluation.md) | V2.1 | arbres binaires de recherche | 14 | 12 | 0 |
| [015](experiments/EXP-015_v2.1_tables-hachage/evaluation.md) | V2.1 | tables de hachage | 14 | 11 | 0 |
| [016](experiments/EXP-016_v2.1_arbre/evaluation.md) | V2.1 | « arbre » (demande ambiguë) | non noté | non noté | bilan : partiellement conforme |
| [017](experiments/EXP-017_v2.1_photosynthese/evaluation.md) | V2.1 | « la photosynthèse » (hors sujet) | sans objet | sans objet | bilan : conforme, demande refusée |

Le skill améliore surtout l'ergonomie et le respect du langage C. Le contenu scientifique était déjà presque au maximum sans lui. Les activités interactives ont aussi apporté de nouveaux défauts : 3 erreurs bloquantes en 10 essais notés avec skill, contre 1 en 5 essais sans. La V2.1 n'en a aucune sur ses deux essais notés.

### Limites

- **Peu d'essais** : un seul par version et par notion. La V2.1 n'est comparée directement à la baseline que sur les arbres binaires de recherche.
- **Évaluation peu indépendante** : Claude propose les notes, un étudiant les retient. Le modèle évaluateur a changé à partir d'EXP-013.
- **Aucun test auprès d'étudiants** ni sur un vrai téléphone. Les sites ont été générés avec un seul modèle.
- **Défis imparfaits** : en V2.1, 5 réponses fausses ont encore été acceptées (2 dans EXP-014, 3 dans EXP-015).
- **Demande ambiguë** : dans EXP-016, le sens choisi est annoncé sur l'accueil, mais la carte cache ce texte. La demande de précision en mode interactif n'a pas été vérifiée.
- **Erreurs possibles** : un enseignant doit relire chaque site avant de le donner à des étudiants.

Analyse complète, durées et coûts : [synthèse finale](documentation/synthese-finale.md).

## Documentation et évaluations

- **Utiliser** : [guide d'utilisation](documentation/guide-utilisation.md)
- **Évaluer** : [protocole](documentation/protocole-experimental.md), [grille d'évaluation](documentation/grille-evaluation.md), [grille complémentaire](documentation/grille-complementaire-v1.md), [index des essais](experiments/README.md)
- **Analyser** : [synthèse de la baseline](documentation/synthese-baseline-v0.md), [synthèse V1 et plan V2](documentation/synthese-v1-et-plan-v2.md), [synthèse finale](documentation/synthese-finale.md)
- **Concevoir** : [cahier des charges](documentation/cahier-des-charges.md), [spécifications V1](documentation/specifications-v1.md), [décisions](documentation/decisions/README.md), [conception artistique](documentation/conception-artistique/README.md)
- **Retracer** : [journal de bord](documentation/journal-de-bord.md), [demandes adressées à l'IA](documentation/prompts-conception.md), [environnement de travail](documentation/environnement.md)
