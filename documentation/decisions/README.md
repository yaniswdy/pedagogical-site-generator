# Fiches de décision (ADR)

Une ADR (*Architecture Decision Record*) consigne **une** décision importante : son contexte, la décision, les options écartées et les conséquences. Elles servent directement à la section 3 du rapport (démarche et justification des choix).

Règles : une ADR acceptée n'est pas réécrite ; si la décision change, une nouvelle ADR la **remplace** et l'ancienne passe au statut « remplacée par ADR-xxx ».

| ADR | Titre | Statut |
|---|---|---|
| [001](ADR-001-skill-niveau-projet.md) | Skill de niveau projet, versionné dans le dépôt | acceptée |
| [002](ADR-002-sites-statiques-sans-dependance.md) | Sites statiques HTML/CSS/JS sans dépendance | acceptée |
| [003](ADR-003-environnement-windows-natif.md) | Environnement Windows natif et vérification du code | acceptée |
| [004](ADR-004-langage-par-defaut.md) | Langage des exemples : C par défaut | remplacée par ADR-008 |
| [005](ADR-005-environnement-experimental-controle.md) | Neutralisation des extensions pendant les expériences | acceptée (environnement validé le 18/12/2026) |
| [006](ADR-006-corrections-audit-phase1.md) | Corrections issues de l'audit de fin de phase 1 | acceptée |
| [007](ADR-007-effort-et-permissions-des-essais.md) | Niveau d'effort et permissions des essais | acceptée |
| [008](ADR-008-langage-c-exclusif.md) | Contenus pédagogiques exclusivement en C | acceptée |
| [009](ADR-009-cadrage-skill-v1.md) | Cadrage du skill v1 : notion ambiguë, exécution du code, notions réservées | acceptée |
| [010](ADR-010-carte-interactivite-claude-design.md) | Navigation par carte, interactivité pédagogique et usage ponctuel de Claude Design | acceptée |
| [011](ADR-011-validation-skill-v1.md) | Validation du skill V1 avant le premier essai : noyau, navigateur, cycles, grille complémentaire | acceptée |

## Modèle

```markdown
# ADR-NNN — Titre

- Statut : proposée | acceptée | remplacée par ADR-xxx
- Date : JJ/MM/AAAA
- Origine : exigence de l'enseignant [E] | choix de conception [C] | résultat d'expérience (EXP-xxx)

## Contexte
## Décision
## Options écartées
## Conséquences
```
