# Métadonnées — EXP-009

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 03:42:47 → 03:56:13 (heure de Paris ; 02:42:47Z → 02:56:13Z) |
| Notion | la récursivité, même notion qu'EXP-003 (baseline v0) |
| Jeu de notions | conception |
| Version du skill | V1.1, tag `skill-v1.1`. Extrait par `git archive skill-v1.1`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `273c1e8` (cible du tag `skill-v1.1`) ; dépôt propre au lancement ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-007 et EXP-008 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-009_lancer.sh` (copie de celui d'EXP-008, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-009_v1.1_recursivite\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-009_prompt.txt`, identique octet pour octet à `EXP-003_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 799 s ≈ 13 min 19 s (`duration_ms` 799 463 ; API 771 899 ms) ; 86 tours |
| Tokens | entrée 78 ; écriture en cache 164 173 ; lecture en cache 3 645 571 ; sortie 94 117 (dont réflexion 24 450) |
| Coût indiqué par la CLI | 3,93 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 5, Read 15, Grep 6, Write 54, Edit 3 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`liste.h`, `liste.c`, 21 programmes et leurs `.attendu`), `socle/` identique à celui du skill ; 125 590 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai V1.1 sur la récursivité (décision de l'étudiant du 21/12/2026) |

## Incidents

1. **Préparation conforme à la V1.1.**
   - 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul.
   - Sortie : `SOCLE OK`. Aucune référence n'avait été lue avant.
2. **Un refus de permission**, sur une lecture : `cd site/socle/js && wc -l *.js && grep … moteur.js`. L'IA a ensuite lu le même fichier avec les outils `Grep` et `Read`. Aucun PowerShell. Comme pour EXP-008, c'est une autre forme après un refus, contraire à la lettre de la règle V1.1, sans effet hors du dossier de l'essai.
3. **Cycles de vérification : 1 sur 3 permis.**
   - `verifier_c.py` : 21 programmes, 0 échec, dès le premier passage.
   - `verifier_site.py` : 0 erreur et 0 avertissement, dès le premier passage.
4. **Rapport final.** Il déclare ne pas avoir regardé le rendu des pages. Il signale une limite du défi 5 : rien ne vérifie que l'appel récursif est terminal. La page, elle, ne le dit pas.
5. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
