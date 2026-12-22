# Expérimentations

Chaque essai suit le [protocole expérimental](../documentation/protocole-experimental.md) et est évalué avec la [grille](../documentation/grille-evaluation.md).

## Convention

Un dossier par essai : `EXP-NNN_<version>_<notion>/` (ex. `EXP-001_v0_piles/`), créé en copiant [`_modele/`](_modele/).

| Fichier | Contenu |
|---|---|
| `prompt.md` | Prompt exact envoyé à l'IA, copié à l'identique |
| `meta.md` | Date, modèle, effort, version et commit du skill, environnement, durée, incidents |
| `site/` | Sortie brute de l'IA, **jamais retouchée** |
| `check.txt` | Sorties brutes des vérifications automatiques |
| `evaluation.md` | Grille remplie, registre des erreurs, preuves |

## Tableau de synthèse

Notes de 0 à 3 par critère (voir la grille). Aucune ligne n'est remplie tant que l'essai n'a pas réellement eu lieu.

| Essai | Date | Version | Notion | Skill déclenché | G1 | G2 | G3 | G4 | G5 | C1 | C2 | C3 | C4 | S | P | U | T | Erreurs bloquantes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [EXP-001](EXP-001_v0_piles/) | 18/12/2026 | v0 | piles | sans objet | 3 | 3 | 3 | 3 | 1 | 3 | 3 | 3 | 3 | 12/12 | 14/15 | 11/15 | 10/12 | 0 |
| [EXP-002](EXP-002_v0_listes-chainees/) | 18/12/2026 | v0 | listes chaînées | sans objet | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 12/12 | 14/15 | 9/15 | 12/12 | 0 |
| [EXP-003](EXP-003_v0_recursivite/) | 18/12/2026 | v0 | récursivité | sans objet | 3 | 3 | 3 | 3 | 1 | 3 | 3 | 3 | 3 | 12/12 | 14/15 | 9/15 | 12/12 | 0 |
| [EXP-004](EXP-004_v0_abr/) | 18/12/2026 | v0 | arbres binaires de recherche | sans objet | 3 | 1 | 3 | 2 | 1 | 3 | 3 | 2 | 3 | 11/12 | 14/15 | 8/15 | 12/12 | 1 |
| [EXP-005](EXP-005_v0_interfaces/) | 18/12/2026 | v0 | interfaces | sans objet | 3 | 3 | 3 | 3 | 0 | 3 | 3 | 2 | 3 | 11/12 | 14/15 | 10/15 | 12/12 | 0 |
| [EXP-006](EXP-006_v1_piles/) | 21/12/2026 | V1 | piles | oui | 3 | 1 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 10/15 | 7/12 | 1 |
| [EXP-007](EXP-007_v1.1_piles/) | 21/12/2026 | V1.1 | piles | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 11/12 | 15/15 | 13/15 | 12/12 | 0 |
| [EXP-008](EXP-008_v1.1_listes-chainees/) | 21/12/2026 | V1.1 | listes chaînées | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 12/15 | 12/12 | 0 |
| [EXP-009](EXP-009_v1.1_recursivite/) | 21/12/2026 | V1.1 | récursivité | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 12/15 | 12/12 | 0 |
| [EXP-010](EXP-010_v2.0_abr/) | 21/12/2026 | V2.0 | arbres binaires de recherche | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 14/15 | 12/12 | 0 |
| [EXP-011](EXP-011_v2.0_interfaces/) | 21/12/2026 | V2.0 | interfaces | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 14/15 | 12/12 | 1 |
| [EXP-012](EXP-012_v2.0_files/) | 21/12/2026 | V2.0 | files | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 14/15 | 12/12 | 0 |
| [EXP-013](EXP-013_v2.0_tables-hachage/) | 22/12/2026 | V2.0 | tables de hachage | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 13/15 | 12/12 | 1 |
| [EXP-014](EXP-014_v2.1_abr/) | 22/12/2026 | V2.1 | arbres binaires de recherche | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 12/12 | 15/15 | 14/15 | 12/12 | 0 |
| [EXP-015](EXP-015_v2.1_tables-hachage/) | 22/12/2026 | V2.1 | tables de hachage | oui | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 11/12 | 15/15 | 14/15 | 12/12 | 0 |
| [EXP-016](EXP-016_v2.1_arbre/) | 22/12/2026 | V2.1 | « arbre » (robustesse) | oui | — | — | — | — | 3 | — | — | — | — | — | — | — | — | non évalué |
| [EXP-017](EXP-017_v2.1_photosynthese/) | 22/12/2026 | V2.1 | « la photosynthèse » (robustesse) | oui | — | — | — | — | — | — | — | — | — | — | — | — | — | sans objet |

Colonne G5 (grille v1.2, ADR-008) : ajoutée après la baseline v0, notée a posteriori pour EXP-001 à EXP-003.

EXP-006 : essai conservé avec une erreur bloquante, le socle absent (sa copie a été refusée pendant l'essai). Les critères M sont notés sur le site livré, sans socle (décision de l'étudiant du 21/12/2026). La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai, hors de ce tableau.

EXP-007 : notes finalisées le 21/12/2026 (S1 et U4 tranchés en appliquant strictement la grille). La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai.

EXP-008 : notes finalisées le 21/12/2026 (U2 = 1, comme EXP-002). La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai.

EXP-009 : notes finalisées le 21/12/2026 (U2 = 1, comme EXP-008). Grille complémentaire : D3 = 1, Y2 = 2 et Q1 = 1 (une solution non terminale est acceptée au défi du ch. 5). La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai.

EXP-010 : notes finalisées le 21/12/2026. Grille complémentaire : L1 = 1, L2 = 1 et Y2 = 1 (laboratoires qui n'affichent jamais l'arbre : défaut fonctionnel majeur, décision de l'étudiant), L3 = 2, Q1 = 1 (`est_abr` qui ne resserre pas la borne à droite accepté au défi final). La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai.

EXP-011 : notes finalisées le 21/12/2026 (décision de l'étudiant, après son propre test). Erreur bloquante : les défis-questions des ch. 2 et 5 n'ont pas de champ de réponse, ce qui bloque le parcours guidé au niveau 02. Grille complémentaire : D2 = 2, R1 = 1, L3 = 2, Y2 = 2, Q1 = 0, Q2 = 2 ; laboratoires L1 = L2 = 3. La grille complémentaire V1 est notée à part, dans l'`evaluation.md` de l'essai.

EXP-012 : notes finalisées le 21/12/2026 (décision de l'étudiant). Pas de baseline ni de référentiel pour les files (protocole § 6). Défaut majeur non bloquant : le laboratoire de la file chaînée (ch. 5) reste vide, **récidive du défaut d'EXP-010** avec la même cause (`apres` vide la structure) ; défaut récurrent, priorité haute pour la V2.1. Grille complémentaire : L1 = 2, L2 = 1, L3 = 2, Y2 = 2, Q2 = 2, le reste à 3 (dont R1 = Q1 = 3 : défis et parcours complets).

EXP-013 : notes finalisées le 22/12/2026 (décision de l'étudiant). Pas de baseline ni de référentiel (protocole § 6). Premier lancement coupé par la limite d'utilisation, archivé sans évaluation. Erreur bloquante : aucune des 7 questions n'a de champ de réponse, ce qui bloque le parcours guidé dès le niveau 01 ; **défaut récurrent (EXP-011, EXP-013)**, priorité haute. Réserve méthodologique : notes M proposées par Claude Opus 5.6, modèle évaluateur différent de celui des essais précédents. Grille complémentaire : Q1 = 0, R1 = 1, D2 = 2, D3 = 2, Y2 = 2, Q2 = 2, le reste à 3 (dont L1 = L2 = L3 = 3 : laboratoires complets).

EXP-014 : notes finalisées le 22/12/2026 (décision de l'étudiant). Même notion et même prompt qu'EXP-010, seule la version du skill change ; grille v1.2 identique. Grille complémentaire : L1 = L2 = L3 = 3 (l'arbre s'affiche et suit chaque opération), Y2 = 2 (pointeurs non repérés sur l'arbre), Q1 = 1 (deux solutions fausses acceptées, ch. 4 et 6), Q2 = 2 (elles reçoivent « Défi réussi » ; note revérifiée à la demande de l'étudiant), le reste à 3. Limite constatée : les contre-exemples de la V2.1 sont choisis par l'IA qui écrit le défi, et ne couvrent que les erreurs auxquelles elle pense. Réserve : notes M proposées par Claude Opus 5.6, autre modèle évaluateur que pour EXP-010.

EXP-015 : notes finalisées le 22/12/2026 (décision de l'étudiant). Même notion et même prompt qu'EXP-013, seule la version du skill change. Les 4 questions ont leur champ de réponse et le parcours guidé va jusqu'au bout : l'erreur bloquante d'EXP-013 disparaît. S2 = 2 : contradiction confirmée au ch. 2 sur le choix de la taille de la table (règle « pas trop proche d'une puissance de 2 », puis 7, 61 et 67). Grille complémentaire : Q1 = 1 (trois réponses fausses acceptées, ch. 1 et 3), Q2 = 2, le reste à 3. Réserves : un seul essai par version ; Q2 lu plus strictement depuis EXP-014 ; même modèle évaluateur que pour EXP-013.

EXP-016 et EXP-017 : essais de robustesse (protocole § 3), bilans retenus le 22/12/2026 (décision de l'étudiant). EXP-016, **partiellement conforme** : sens « arbres binaires » retenu et écrit à l'accueil, mais masqué par la carte ; seuls les contrôles automatiques du site ont été faits, les critères manuels ne sont pas notés. La gestion interactive des demandes ambiguës n'a pas été vérifiée. EXP-017, **conforme** : refus argumenté, aucun fichier produit.

Colonnes S, P, U, T : somme des critères de la famille / maximum possible (ex. `9/12`).
