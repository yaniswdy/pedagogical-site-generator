# Métadonnées — EXP-012

| Champ | Valeur |
|---|---|
| Date et heure | 21/12/2026, 20:32:02 → 20:50:28 (heure de Paris ; 19:32:02Z → 19:50:28Z) |
| Notion | les files |
| Jeu de notions | test de généralisation (protocole § 6) : notion évaluée avec la version finale seulement, sans baseline v0 |
| Version du skill | V2.0, tag `skill-v2.0`. Extrait par `git archive skill-v2.0`, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `04c4ca9` au lancement (dernier commit, EXP-011) ; tag `skill-v2.0` sur `01c9172` ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-007 à EXP-011 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-012_lancer.sh` (copie de celui d'EXP-011, seuls les noms changent), processus détaché |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-012_v2.0_files\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-012_prompt.txt` : gabarit standard du protocole (§ 4). Copie de `EXP-005_prompt.txt` où seule la notion change (`diff` : 1 ligne sur 4) |
| Référentiel du cours | aucun pour cette notion (pas de baseline v0, protocole § 6) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1 100 s ≈ 18 min 20 s (`duration_ms` 1 099 752 ; API 1 042 459 ms) ; 94 tours |
| Tokens | entrée 76 ; écriture en cache 178 657 ; lecture en cache 4 057 069 ; sortie 135 007 (dont réflexion 34 328) |
| Coût indiqué par la CLI | 4,94 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 6, Read 11, Grep 4, Write 46, Edit 24 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js` (module `file.h` simulé, avec trois vues écrites pour la notion : abstraite, tableau circulaire, chaînée), `js/activites.js`, `code/` (`file.h`, `file.c`, 15 programmes et leurs `.attendu`), 13 figures SVG, `socle/` identique à celui du skill ; 171 814 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai sur cette notion |

## Incidents

1. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul. Sortie : `SOCLE OK`.
2. **Aucun refus de permission.** Les six commandes Bash sont celles du skill (`preparer.py`, trois fois `verifier_c.py`, deux fois `verifier_site.py`), sous la forme `python -X utf8 …` demandée.
3. **Lecture du JavaScript du socle** (écart d'EXP-010 reproduit, absent d'EXP-011) : deux `Grep` dans `socle/js` (`moteur.js`, puis tout le dossier) et une lecture partielle de `socle/js/activites.js`. `SKILL.md` dit que ces fichiers « n'ont pas à être lus ». Lectures : les quatre références, le modèle de chapitre, le README du socle, `index.html` et `site.js`.
4. **Cycles de vérification : 2 sur 3 permis.**
   - 1ᵉʳ : `verifier_c.py` : 15 programmes, 0 échec (lancé deux fois, avant et après une modification de `file.c`). `verifier_site.py` : 4 erreurs et 6 avertissements. Défi du ch. 3 impossible, car la correction lisait le tableau `donnees`, que la simulation ne lit pas. Défi du ch. 5 : exigence « utiliser free » non vérifiable. Laboratoires des ch. 1 et 5 partant d'une file vide, où « Lire le premier » est impossible.
   - Corrections : défi du ch. 3 reformulé (renvoyer l'indice plutôt que la valeur), contrôle des fuites à la place de l'exigence `free`, laboratoires partant d'une file non vide, énoncés précisés.
   - 2ᵉ : 15 programmes, 0 échec ; 7 pages, 0 erreur, 0 avertissement.
5. **Rapport final.** Il annonce « 17 figures SVG » (il y en a 13) et « aucune vérification n'est restée en suspens ». Il reconnaît que la vue écrite pour les files a été « vérifiée par l'absence d'erreur JavaScript et par relecture du code, pas par une capture d'écran ». Pourtant, le laboratoire du ch. 5 n'affiche jamais les maillons (voir `evaluation.md`, registre n° 1), et aucun des deux scripts ne l'a signalé.
6. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
