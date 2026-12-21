# Métadonnées — EXP-010

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 14:58:38 → 15:17:15 (heure de Paris ; 13:58:38Z → 14:17:15Z) |
| Notion | les arbres binaires de recherche, même notion qu'EXP-004 (baseline v0) |
| Jeu de notions | comparaison sur notions inédites (protocole § 6) |
| Version du skill | V2.0, tag `skill-v2.0`. Extrait par `git archive skill-v2.0`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `01c9172` (cible du tag `skill-v2.0`, publié sur `origin`) ; dépôt propre au lancement ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-007 à EXP-009 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-010_lancer.sh` (copie de celui d'EXP-009, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-010_v2.0_abr\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-010_prompt.txt`, identique octet pour octet à `EXP-004_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1111 s ≈ 18 min 31 s (`duration_ms` 1 110 949 ; API 1 084 264 ms) ; 72 tours |
| Tokens | entrée 72 ; écriture en cache 198 433 ; lecture en cache 3 321 902 ; sortie 137 119 (dont réflexion 48 897) |
| Coût indiqué par la CLI | 4,99 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 3, Read 14, Grep 7, Glob 1, Write 42, Edit 2 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js` (opérations simulées et vue de l'arbre écrite pour la notion), `js/activites.js`, `code/` (`abr.h`, `abr.c`, 15 programmes et leurs `.attendu`), `socle/` identique à celui du skill ; 162 400 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai V2.0 ; même notion et même prompt qu'EXP-004 (v0) |

## Incidents

1. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul. Sortie : `SOCLE OK`.
2. **Aucun refus de permission.** Les trois commandes Bash sont celles du skill (`preparer.py`, `verifier_c.py`, `verifier_site.py`), sous la forme `python -X utf8 …` demandée.
3. **Lecture du JavaScript du socle.** L'IA a lu `vues.js`, `moteur.js` et `activites.js` du socle (5 `Read` et 5 `Grep`), alors que le SKILL.md V2 indique que ces fichiers « n'ont pas à être lus ». Sans effet hors du dossier de l'essai ; écart à la consigne relevé au registre.
4. **Cycles de vérification : 1 sur 3 permis.**
   - `verifier_c.py` : 15 programmes, 0 échec, dès le premier passage.
   - `verifier_site.py` : 0 erreur et 0 avertissement, dès le premier passage (7 pages, largeur réelle 375 px).
5. **Rapport final.** Il affirme que « toutes les activités ont été rejouées ». Les trois laboratoires n'affichent pourtant jamais l'arbre (voir `evaluation.md`, registre n° 1) : l'affirmation est inexacte pour eux.
6. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
