# Métadonnées — EXP-014

| Champ | Valeur |
|---|---|
| Date et heure | 22/12/2026, 13:40:41 → 13:58:56 (heure de Paris ; 12:40:41Z → 12:58:56Z) |
| Notion | les arbres binaires de recherche, même notion qu'EXP-010 (V2.0) et EXP-004 (baseline v0) |
| Version du skill | V2.1, tag `skill-v2.1`. Extrait par `git archive skill-v2.1`, identique à la copie de travail |
| Commit | `0979fec` (cible du tag `skill-v2.1`, et HEAD au lancement) ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-010 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions. Lanceur `C:\claude-exp\runs\EXP-014_lancer.sh` : copie de celui d'EXP-010, seuls les noms changent (comparaison par `diff`). Ajouts autour de l'essai, sans effet sur ce que l'IA reçoit : délai maximum de 60 min et mise en veille du PC bloquée |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-014_v2.1_abr\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-014_prompt.txt`, identique octet pour octet à `EXP-010_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1090 s ≈ 18 min 10 s (`duration_ms` 1 090 234 ; API 1 036 696 ms) ; 75 tours |
| Tokens | entrée 76 ; écriture en cache 176 478 ; lecture en cache 3 419 612 ; sortie 132 210 (dont réflexion 39 116) |
| Coût indiqué par la CLI | 4,74 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 5, Read 11, Grep 7, Write 46, Edit 3 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres (dans `chapitres/`), `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`abr.h`, `abr.c`, 16 programmes et leurs `.attendu`), `socle/` identique à celui du tag (README exclu) ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` |
| Essai répété de | même notion et même prompt qu'EXP-010 ; seule la version du skill change |

## Incidents

1. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py`.
2. **Aucun refus de permission.** Sortie d'erreur vide. Le dossier du skill n'a pas été modifié pendant l'essai.
3. **Lecture du JavaScript du socle.** L'IA a lu une partie de `moteur.js` (2 `Read` et 7 `Grep`), comme dans EXP-010. Elle a aussi essayé de lire `site/socle/README.md`, qui n'existe pas. Sans effet sur l'essai.
4. **Cycles de vérification.**
   - `verifier_c.py` : 1 échec au premier passage. La sortie attendue de `05-exercice` était fausse ; l'IA a réordonné l'exercice et l'a expliqué dans le cours. Second passage : 16 programmes, 0 échec.
   - `verifier_site.py` : 0 erreur et 0 avertissement au premier passage ; parcours guidé 6 niveaux sur 6.
5. **Rapport final fidèle.** Il dit que les solutions fausses *prévues* pour chaque défi sont refusées, ce qui est exact ; il ne dit pas que toute solution fausse l'est.
