# ADR-008 — Contenus pédagogiques exclusivement en C

- Statut : acceptée (démarche validée par l'étudiant le 18/12/2026)
- Date : 18/12/2026
- Origine : correction du besoin par l'étudiant (langage du cours), après la baseline v0 (EXP-001 à EXP-003)
- Remplace : [ADR-004](ADR-004-langage-par-defaut.md)

## Contexte

L'ADR-004 prévoyait le C par défaut, Java pour les notions orientées objet (interfaces) et Python sur demande. L'étudiant précise que **toutes** les notions du projet sont enseignées en C, y compris les interfaces.

Cette correction arrive après les trois essais v0, qui ne fixaient aucun langage dans le prompt. Les blocs de code de leurs sites, par langage :

| Essai | C | Autres |
|---|---|---|
| EXP-001 (piles) | 4 | 23 Python, 1 Java |
| EXP-002 (listes chaînées) | 54 | 7 Python |
| EXP-003 (récursivité) | 1 | 76 Python |

## Décision

1. Le contenu des sites (explications, exemples de code, exercices, corrections) utilise **exclusivement le C**, quelle que soit la notion. Le skill n'a plus d'option de langage.
2. HTML, CSS et JavaScript restent autorisés pour la réalisation technique des sites ; Python reste l'outil interne de vérification.
3. **Le prompt du protocole (§4) n'est pas modifié** : il ne reprend que l'énoncé et reste identique avec et sans skill. Le langage est une exigence du cours, que le skill doit appliquer ; la v0 mesure ce que fait le modèle sans lui.
4. La grille passe en v1.2 avec un critère **G5 « Langage C »**, fixé avant d'être appliqué et noté par comptage automatique des blocs de code. Il est appliqué a posteriori aux trois essais v0 ; leurs autres notes sont inchangées.
5. La notion de test « interfaces (Java) » devient « interfaces en C ». Ce qu'elle recouvre (séparation `.h` / `.c` et type opaque, tables de pointeurs de fonctions, ou les deux) sera fixé par l'étudiant avant les essais sur notions inédites.
6. Les permissions des essais (ADR-007) **ne changent pas**, pour garder les essais comparables.

## Options écartées

- **Ajouter « en langage C » au prompt et relancer la v0** : trois essais à refaire (environ 1 h et 15 $ au tarif public, plus l'évaluation) ; le prompt ne reprendrait plus seulement l'énoncé, et l'apport du skill sur le langage ne serait plus mesurable.
- **Conserver Java pour les interfaces** : contraire au cours.

## Conséquences

- Le skill ne gère qu'une chaîne de compilation de contenu (GCC) ; les vérifications Java ne servent plus qu'aux essais v0 déjà faits.
- Les notes C1 à C4 d'EXP-001 et d'EXP-003 portent en majorité sur du Python : elles restent valides pour ce qu'elles mesurent, mais ne renseignent pas sur la qualité du C généré sans skill.
- La notion « interfaces en C » est moins standardisée qu'en Java : sa définition devra être écrite avant l'essai pour que S1 (exactitude des définitions) soit évaluable.
