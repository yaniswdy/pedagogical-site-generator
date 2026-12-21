# Métadonnées — EXP-006

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 01:22:22 → 01:37:38 (heure de Paris ; 00:22:22Z → 00:37:38Z) |
| Notion | les piles |
| Jeu de notions | conception |
| Version du skill | V1 ; **aucun tag dans le dépôt** au lancement. Le skill a été extrait du commit `0f8fbf0` par `git archive` (contenu identique à la copie de travail, hors fins de ligne). Tag à poser : `skill-v1.0` sur `0f8fbf0` |
| Commit | `0f8fbf0` (dépôt propre au lancement ; essai hors dépôt) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-001 à EXP-005 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, synchronisations et mémoire désactivées, environnement vidé (`run.sh`), permissions de l'ADR-007, lanceur `C:\claude-exp\runs\EXP-006_lancer.sh` en processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; aucun skill synchronisé ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-006_v1_piles\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : premier appel d'outil `Skill` avec `generating-pedagogical-sites` (trace, 1ʳᵉ action) |
| Durée de génération | 911 s ≈ 15 min 11 s (`duration_ms` 910 814 ; API 875 304 ms) ; 58 tours |
| Tokens | entrée 60 ; écriture en cache 178 244 ; lecture en cache 2 906 553 ; sortie 105 916 (dont réflexion 35 147) |
| Coût indiqué par la CLI | 4,13 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Read 13, Write 30, Edit 3, Bash 4, PowerShell 2, Glob 1, Grep 2 |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres HTML, `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`pile.h`, `pile.c`, 17 programmes et leurs `.attendu`) ; 134 782 octets ; **pas de dossier `socle/`** ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | — |

## Incidents

1. **Copie du socle refusée (bloquant pour le design et l'interactivité).**
   - Le premier appel de `preparer.py` a été fait avec l'outil **PowerShell**, et non Bash, dans une commande composée : `python … preparer.py site; Get-ChildItem …`. Il a été refusé (« Command contains script block that may execute arbitrary code »).
   - Le deuxième appel, `python … preparer.py site` seul, toujours avec PowerShell, a aussi été refusé (« requires approval »). `--allowedTools` n'autorise que `Bash(python:*)`. `permission_denials` liste ces deux refus.
   - L'IA n'a pas réessayé avec l'outil Bash, alors qu'elle l'a ensuite utilisé sans refus pour `verifier_c.py` et `verifier_site.py`. Elle cite la règle du skill : un refus ne se contourne pas.
   - Conséquence : le site n'a ni socle, ni styles, ni carte, ni moteur.
2. **`verifier_site.py` lancé par l'IA : 148 erreurs**, toutes liées au socle absent. L'IA le signale, ne prétend pas que le site fonctionne, et demande à l'utilisateur de lancer `preparer.py` (message final).
3. `verifier_c.py` lancé par l'IA : 17 programmes, 0 échec.
4. L'IA a écrit les fichiers `.attendu` avec `printf` dans Bash (`cd … && printf … > fichier`). La commande a été acceptée.
5. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le commit).
