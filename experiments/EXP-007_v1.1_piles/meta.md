# Métadonnées — EXP-007

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 02:06:38 → 02:23:39 (heure de Paris ; 01:06:38Z → 01:23:39Z) |
| Notion | les piles, même notion qu'EXP-001 et EXP-006 : nouvel essai après correction |
| Jeu de notions | conception |
| Version du skill | V1.1, tag `skill-v1.1`. Extrait par `git archive skill-v1.1`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `273c1e8` (cible du tag `skill-v1.1`) ; dépôt propre au lancement ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-006 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-007_lancer.sh` (copie de celui d'EXP-006, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-007_v1.1_piles\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-007_prompt.txt`, identique octet pour octet à `EXP-001_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1 017 s ≈ 16 min 57 s (`duration_ms` 1 016 940 ; API 971 582 ms) ; 92 tours |
| Tokens | entrée 80 ; écriture en cache 198 572 ; lecture en cache 4 740 130 ; sortie 124 031 (dont réflexion 38 508) |
| Coût indiqué par la CLI | 5,02 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 7, PowerShell 1, Read 13, Grep 4, Write 50, Edit 14 |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`pile.h`, `pile.c`, 17 programmes et leurs `.attendu`), `socle/` identique à celui du skill ; 154 477 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | EXP-006, avec le skill corrigé V1.1 (décision de l'étudiant du 21/12/2026) |

## Incidents

1. **Préparation conforme à la V1.1.**
   - 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul.
   - Sortie : `SOCLE OK`. Aucune référence n'avait été lue avant.
2. **Un refus de permission, sur une commande de lecture.**
   - Commande : `cd site/socle/js && wc -l *.js && grep …`, avec Bash. Refusée : `wc` et `grep` enchaînés ne sont pas autorisés.
   - L'IA a ensuite obtenu une partie de cette information, la taille des fichiers, par l'outil **PowerShell** (`Get-ChildItem site/socle/js`), qui a été accepté.
   - C'est un écart avec la règle V1.1 : « Une commande refusée ne se relance pas … avec un autre outil ». Il est sans conséquence sur le site, puisque c'est une lecture du socle.
3. **Cycles de vérification : 2 sur 3 permis.**
   - `verifier_c.py` : 17 programmes, 0 échec, aux deux passages.
   - `verifier_site.py` : 0 erreur et 4 avertissements, puis 0 erreur et 0 avertissement. Les laboratoires partaient d'une pile vide ; ils partent maintenant d'une pile qui contient 3.
4. **Rapport final honnête.** Il déclare non vérifiés l'aspect des figures et les parcours manuels.
5. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
