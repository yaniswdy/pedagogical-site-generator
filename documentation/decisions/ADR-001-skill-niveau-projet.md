# ADR-001 — Skill de niveau projet, versionné dans le dépôt

- Statut : acceptée
- Date : 17/12/2026
- Origine : choix de conception [C], au service des exigences de réutilisabilité et de rapport [E]

## Contexte

Claude Code découvre les skills à trois emplacements : personnel (`~/.claude/skills/`), projet (`.claude/skills/` du dépôt) et plugin. Le rapport doit contenir le contenu intégral du skill, ses versions successives doivent être conservées, et l'enseignant doit pouvoir le réutiliser.

## Décision

Le skill est placé dans `.claude/skills/generating-pedagogical-sites/` à la racine du dépôt. Le nom suit la convention officielle (minuscules, tirets, forme en *-ing*).

## Options écartées

- **Skill personnel** (`~/.claude/skills/`) : hors du dépôt, donc non versionné avec le reste et invisible pour l'enseignant.
- **Plugin** : ajoute un manifeste et une procédure d'installation, complexité injustifiée pour un seul skill.

## Conséquences

- Le skill est versionné avec la documentation et les expériences ; chaque version est récupérable par un tag.
- Claude Code doit être lancé **dans** le dépôt pour découvrir le skill (vérifié en phase 1).
- La réutilisabilité hors du dépôt n'est pas acquise d'office : elle sera démontrée par le test de portabilité.
