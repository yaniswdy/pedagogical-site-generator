# ADR-007 — Niveau d'effort et permissions des essais

- Statut : acceptée (choix de l'étudiant)
- Date : 18/12/2026
- Origine : préparation du premier essai (EXP-001), choix de conception [C]

## Contexte

Le protocole v1.1 fixe le modèle mais demande seulement de **relever** le niveau d'effort. Les essais sont lancés en mode non interactif (`claude -p`, validé par le test de l'ADR-005) : toute action non autorisée d'avance y est refusée, donc les permissions données à l'IA font partie des conditions expérimentales.

## Décision

Pour **tous** les essais (v0 comprise) :

- effort fixé explicitement : `--effort medium` ;
- permissions : `--permission-mode acceptEdits` (création et modification de fichiers dans le dossier d'essai) et `--allowedTools "Bash(gcc:*)" "Bash(javac:*)" "Bash(java:*)" "Bash(python:*)"` (l'IA peut compiler et exécuter son code) ; toute autre commande est refusée.

Commande complète (lancée depuis le dossier d'essai, avec l'environnement de l'ADR-005) :

```text
claude -p --model claude-opus-5-5 --effort medium --permission-mode acceptEdits --allowedTools "Bash(gcc:*)" "Bash(javac:*)" "Bash(java:*)" "Bash(python:*)" --output-format stream-json --verbose < prompt.txt
```

La sortie `stream-json` est conservée hors du dossier d'essai ; elle donne la durée, les tokens et le coût.

## Options écartées

- Effort `high` : plus coûteux en tokens à chaque essai.
- Effort par défaut de la CLI : moins reproductible si la valeur par défaut change.
- Écriture seule : l'IA ne pourrait pas tester son code, contrairement à un usage réel.
- Tout autoriser (`bypassPermissions`) : l'IA pourrait agir hors du dossier d'essai.

## Conséquences

- Le protocole reste en v1.1 : il demande de relever l'effort, cette ADR le fixe en plus.
- Une commande composée (`cd … && gcc …`) ou une commande non listée (`mkdir`, `ls`) est refusée ; les refus sont relevés dans `meta.md` (incidents).
