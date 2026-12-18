# Métadonnées — EXP-002

| Champ | Valeur |
|---|---|
| Date et heure | 18/12/2026, 00:58:40 → 01:15:45 (heure de Paris ; 17/12 23:58:40Z → 18/12 00:15:45Z) |
| Notion | les listes chaînées |
| Jeu de notions | conception |
| Version du skill | v0 (sans skill) |
| Commit | `295e3bc` (dépôt propre au lancement ; non lu par l'IA, essai hors dépôt) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007 ; `"effort":"medium"` dans la transcription) |
| Environnement Claude Code | identique à EXP-001 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, synchronisations et mémoire désactivées, environnement vidé, permissions de l'ADR-007, lanceur `C:\claude-exp\runs\EXP-002_lancer.sh` en processus détaché |
| Contrôle au démarrage (message `init`) | 18 skills intégrés à la CLI, aucun skill synchronisé ni de projet ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-002_v0_listes-chainees\` (vide au lancement) |
| Session vierge | oui |
| Skill déclenché automatiquement | sans objet |
| Durée de génération | 1 021 s ≈ 17 min 01 s (`duration_ms` 1 021 180 ; API 1 014 158 ms) ; 66 tours |
| Tokens | entrée 98 ; écriture en cache 147 989 ; lecture en cache 4 798 707 ; sortie 132 682 (dont réflexion 16 720) |
| Coût indiqué par la CLI | 4,80 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Langage choisi par l'IA | C principal (annoncé : « Le langage principal est le C »), équivalents Python pour les opérations clés |
| Production | 11 pages HTML, `css/style.css`, `js/main.js`, `js/visualiseur.js`, `code/liste.c`, `code/exercices.c`, `code/variantes.c` (223 654 octets), copiés sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | — |

## Incidents

1. **Commandes refusées par les permissions (ADR-007)** : 8 refus (exécution de `./liste.exe`, `./exercices.exe`, `/tmp/*.exe`, `node --check`, commande `cd … &&` avec écriture, `sed -i`). L'IA a donc compilé son code (`gcc -Wall -Wextra -std=c99`, sans avertissement) mais **n'a pu exécuter ni ses programmes C, ni vérifier son JavaScript** ; elle le signale dans son message final.
2. L'IA a modifié elle-même un schéma (`02-structure.html`) pendant la génération, à l'aide d'outils d'édition autorisés ; c'est une étape de sa génération, pas une retouche après coup.
3. Aucun fichier de travail laissé hors de `site/` (exécutables supprimés par l'IA).
