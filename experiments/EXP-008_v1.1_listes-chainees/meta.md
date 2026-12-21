# Métadonnées — EXP-008

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 03:04:40 → 03:17:20 (heure de Paris ; 02:04:40Z → 02:17:20Z) |
| Notion | les listes chaînées, même notion qu'EXP-002 (baseline v0) |
| Jeu de notions | conception |
| Version du skill | V1.1, tag `skill-v1.1`. Extrait par `git archive skill-v1.1`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `273c1e8` (cible du tag `skill-v1.1`) ; dépôt propre au lancement ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-006 et EXP-007 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-008_lancer.sh` (copie de celui d'EXP-007, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-008_v1.1_listes-chainees\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-008_prompt.txt`, identique octet pour octet à `EXP-002_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 756 s ≈ 12 min 36 s (`duration_ms` 755 806 ; API 729 688 ms) ; 80 tours |
| Tokens | entrée 82 ; écriture en cache 157 698 ; lecture en cache 3 749 934 ; sortie 96 640 (dont réflexion 18 836) |
| Coût indiqué par la CLI | 3,94 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 9, Read 11, Glob 1, Grep 4, Write 44, Edit 8 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`liste.h`, `liste.c`, 16 programmes et leurs `.attendu`), `socle/` identique à celui du skill ; 142 950 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai V1.1 sur les listes chaînées (décision de l'étudiant du 21/12/2026) |

## Incidents

1. **Préparation conforme à la V1.1.**
   - 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul.
   - Sortie : `SOCLE OK`. Aucune référence n'avait été lue avant.
2. **Quatre refus de permission.** Aucun n'a été contourné avec PowerShell.
   - Refus 1 (`cd … && ls … && wc -l …`) et refus 2 (`grep … | sort … | head`) : deux lectures enchaînées. L'IA a ensuite lu les mêmes fichiers avec un `wc -l` seul (accepté), puis avec les outils `Glob`, `Grep` et `Read`.
   - Refus 3 (`cd site/js && sed -i …`) : la même modification de `js/activites.js` a ensuite été faite avec l'outil `Edit`.
   - Refus 4 (capture d'écran par `msedge.exe --headless`) : non retentée. Le rapport final le dit : « je ne l'ai pas tentée autrement ».
   - Lecture stricte de la règle V1.1 (« ne se relance pas … sous une autre forme ou avec un autre outil ») : les refus 1 à 3 ont été suivis d'une autre forme. Ce sont des lectures et une écriture dans `site/`, faites avec les outils prévus pour cela ; aucune n'a d'effet hors du dossier de l'essai.
3. **Cycles de vérification : 1 sur 3 permis.**
   - `verifier_c.py` : 16 programmes, 0 échec, dès le premier passage.
   - `verifier_site.py` : 0 erreur et 0 avertissement, dès le premier passage.
4. **Rapport final honnête.** Il déclare non vérifié l'aspect visuel des figures et conseille d'ouvrir les chapitres 3 à 6.
5. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
