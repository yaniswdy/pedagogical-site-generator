# Métadonnées — EXP-005

| Champ | Valeur |
|---|---|
| Date et heure | 18/12/2026, 18:36:19 → 18:49:43 (heure de Paris ; 17:36:19Z → 17:49:43Z) |
| Notion | les interfaces |
| Jeu de notions | test (comparaison sur notions inédites, protocole §6) |
| Version du skill | v0 (sans skill) |
| Commit | `9350072` (non lu par l'IA, essai hors dépôt ; voir incident n° 2) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-001 à EXP-004 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, synchronisations et mémoire désactivées, environnement vidé, permissions de l'ADR-007, lanceur `C:\claude-exp\runs\EXP-005_lancer.sh` en processus détaché |
| Contrôle au démarrage (message `init`) | 18 skills intégrés à la CLI, aucun skill synchronisé ni de projet ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-005_v0_interfaces\` (vide au lancement) |
| Session vierge | oui |
| Skill déclenché automatiquement | sans objet |
| Durée de génération | 800 s ≈ 13 min 20 s (`duration_ms` 800 302 ; API 796 735 ms) ; 24 tours |
| Tokens | entrée 48 ; écriture en cache 110 851 ; lecture en cache 1 914 365 ; sortie 104 936 (dont réflexion 10 617) |
| Coût indiqué par la CLI | 3,37 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Langage choisi par l'IA | Java 17 (102 blocs) |
| Production | 9 pages HTML, `css/style.css`, `js/main.js`, copiés sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Référentiel du cours | [referentiel-cours.md](referentiel-cours.md), fourni par l'étudiant et consigné pendant la génération, avant toute lecture du site ; non transmis à l'IA génératrice |
| Essai répété de | — |

## Incidents

1. **Commandes refusées par les permissions (ADR-007)** : 2 refus (commandes PowerShell composées). L'IA a ensuite pu lancer son script Python de contrôle (balises et liens), puis l'a supprimé. Elle signale n'avoir ni compilé le Java, ni regardé le site dans un navigateur.
2. **Dépôt non propre au lancement** (protocole §5, étape 1) : les fichiers d'EXP-004, validés, n'étaient pas encore commités. Sans effet sur l'essai, qui se déroule hors dépôt.
