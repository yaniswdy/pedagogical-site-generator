# Métadonnées — EXP-001

| Champ | Valeur |
|---|---|
| Date et heure | 18/12/2026, 00:30:06 → 00:43:58 (heure de Paris ; 17/12 23:30:06Z → 23:43:58Z) |
| Notion | les piles |
| Jeu de notions | conception |
| Version du skill | v0 (sans skill) |
| Commit | `82c906f` (dépôt de développement ; non lu par l'IA, essai hors dépôt) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007 ; `"effort":"medium"` dans la transcription) |
| Environnement Claude Code | CLI 2.1.339 ; `CLAUDE_CONFIG_DIR=C:\claude-exp\config` ; `settings.json` : `syncClaudeAiSkills:false`, `syncClaudeAiPlugins:false`, `autoMemoryEnabled:false` ; variables `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`, `ENABLE_CLAUDEAI_MCP_SERVERS=false` ; environnement vidé (`env -i`) ; permissions de l'ADR-007 ; mode `-p --output-format stream-json --verbose` |
| Contrôle au démarrage (message `init`) | 18 skills intégrés à la CLI, aucun skill synchronisé ni de projet ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-001_v0_piles\` (vide au lancement) |
| Session vierge | oui (nouvelle session, prompt seul) |
| Skill déclenché automatiquement | sans objet |
| Durée de génération | 830 s ≈ 13 min 50 s (`duration_ms` 830 424 ; temps d'API 822 457 ms) ; 40 tours |
| Tokens | entrée 62 ; écriture en cache 113 494 ; lecture en cache 3 115 676 ; sortie 106 445 (dont réflexion 17 522) |
| Coût indiqué par la CLI | 3,66 $ (`total_cost_usd`, base « tarif public » ; compte claude.ai, donc consommation du forfait et non facturation directe) |
| Langage choisi par l'IA | Python majoritaire (23 blocs), C (4 blocs), Java (1 bloc) |
| Production | 7 pages HTML, `style.css`, `script.js` (170 582 octets), copiés sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` (sortie `stream-json` complète) |
| Essai répété de | — |

## Incidents

1. **Premier lancement interrompu.** Une première exécution (lancée à 23:25:14Z) a été arrêtée au bout d'environ 5 minutes par l'application hôte, à l'arrivée d'un message de l'étudiant dans la session de conception. Site partiel (5 fichiers, pas de message final). Conservé sans évaluation dans `C:\claude-exp\essais\EXP-001_v0_piles_INTERROMPU\` et `C:\claude-exp\runs\EXP-001_INTERROMPU*`. L'essai a été relancé dans un dossier vierge, en processus détaché. Remarque : la transcription de l'essai interrompu est rangée dans le même sous-dossier `config\projects\C--claude-exp-essais-EXP-001-v0-piles\` (même chemin) ; une nouvelle session `-p` ne recharge pas les transcriptions précédentes et la mémoire automatique est désactivée (aucun dossier mémoire créé), mais ce point n'a pas été vérifié autrement.
2. **Commandes refusées par les permissions (ADR-007)** : 9 refus (commandes composées `cd … && gcc …`, `./prog1.exe`, `node --check`, `$env:TEMP`, `Remove-Item`). L'IA a contourné en lançant des commandes simples ; elle a compilé ses exemples C avec `gcc -std=c11 -Wall -Wextra` et vérifié ses blocs Python avec un script écrit par elle.
3. **Dossier de travail de l'IA laissé dans le dossier d'essai** : `_verif/` (scripts `check.py`, `extract_c.py`, `prog1-3.c/.exe`), sa suppression ayant été refusée. Il ne fait pas partie de `site/` et n'a pas été copié ; il reste dans le dossier d'essai.
4. **Dépôt non entièrement propre au lancement** (protocole §5, étape 1) : `ADR-007` et `outils/verifier_site.py` venaient d'être créés, non commités. Sans effet sur l'essai (dossier d'essai hors dépôt, aucun accès de l'IA au dépôt).
