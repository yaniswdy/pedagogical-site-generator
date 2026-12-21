# Métadonnées — EXP-011

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 19:43:10 → 19:59:36 (heure de Paris ; 18:43:10Z → 18:59:36Z) |
| Notion | les interfaces, même notion qu'EXP-005 (baseline v0) |
| Jeu de notions | comparaison sur notions inédites (protocole § 6) |
| Version du skill | V2.0, tag `skill-v2.0`. Extrait par `git archive skill-v2.0`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `5de27a9` au lancement (dernier commit, EXP-010) ; tag `skill-v2.0` sur `01c9172` ; dépôt propre ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-007 à EXP-010 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-011_lancer.sh` (copie de celui d'EXP-010, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-011_v2.0_interfaces\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-011_prompt.txt`, identique octet pour octet à `EXP-005_prompt.txt` (`cmp`) |
| Référentiel du cours | [referentiel-cours.md d'EXP-005](../EXP-005_v0_interfaces/referentiel-cours.md), utilisé **pour l'évaluation seulement** ; non transmis à l'IA génératrice (prompt inchangé, essai hors dépôt) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 981 s ≈ 16 min 21 s (`duration_ms` 981 010 ; API 923 565 ms) ; 75 tours |
| Tokens | entrée 76 ; écriture en cache 158 295 ; lecture en cache 3 489 083 ; sortie 118 078 (dont réflexion 35 967) |
| Coût indiqué par la CLI | 4,33 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 5, Read 8, Grep 3, Glob 1, Write 50, Edit 5 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Sens donné à « interfaces » | interface d'un module C (`.h` / `.c`), annoncé sur l'accueil, avec les autres sens du mot (interface graphique, mot-clé `interface` de Java) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js` (module `pile.h` simulé), `js/activites.js`, `code/` (`pile.h`, `pile.c`, `compteur.h`, `compteur.c`, 17 programmes et leurs `.attendu`), 9 figures SVG, `socle/` identique à celui du skill ; 155 302 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai V2.0 sur cette notion ; même notion et même prompt qu'EXP-005 (v0) |

## Incidents

1. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul. Sortie : `SOCLE OK`.
2. **Aucun refus de permission.** Les cinq commandes Bash sont celles du skill (`preparer.py`, deux fois `verifier_c.py`, deux fois `verifier_site.py`), sous la forme `python -X utf8 …` demandée.
3. **Aucune lecture du JavaScript du socle** (écart d'EXP-010 non reproduit). Lectures : les quatre références du skill, le modèle de chapitre, le README du socle (deux `Grep` puis `Read`), `verifier_c.py` (un `Grep`), et les fichiers `index.html` et `site.js` copiés par `preparer.py`.
4. **Cycles de vérification : 2 sur 3 permis.**
   - 1ᵉʳ : `verifier_c.py` : 17 programmes, 0 échec ; `verifier_site.py` : 0 erreur, 0 avertissement.
   - Relecture : une phrase du ch. 1 corrigée (le texte invitait à dépiler « une fois de trop », ce qui ne provoquait pas d'erreur).
   - 2ᵉ : mêmes résultats.
5. **Rapport final.** Il affirme qu'« aucune vérification prévue n'a été omise ». Pourtant les défis des ch. 2 et 5 n'ont pas de champ de réponse et ne peuvent pas être réussis (voir `evaluation.md`, registre n° 1), et aucun des deux scripts ne l'a signalé. Les limites annoncées (laboratoires et simulateurs absents aux ch. 5 et 6, implémentation chaînée décrite sans code) sont exactes.
6. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
