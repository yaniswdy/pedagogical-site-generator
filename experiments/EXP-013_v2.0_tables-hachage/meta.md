# Métadonnées — EXP-013

| Champ | Valeur |
|---|---|
| Date et heure | 22/12/2026, 00:23:07 → 00:42:20 (heure de Paris ; 21/12 23:23:07Z → 23:42:20Z). Un premier lancement, interrompu, avait eu lieu le 21/12 à 21:57 (incident 1) |
| Notion | les tables de hachage |
| Jeu de notions | test de généralisation (protocole § 6) : notion évaluée avec la version finale seulement, sans baseline v0 |
| Version du skill | V2.0, tag `skill-v2.0`. Extrait à nouveau par `git archive skill-v2.0` dans un dossier vierge, identique à la copie de travail hors fins de ligne (`diff -r --strip-trailing-cr`) |
| Commit | `be84003` au lancement (dernier commit, EXP-012) ; tag `skill-v2.0` sur `01c9172` ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-007 à EXP-012 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et mêmes permissions, lanceur `C:\claude-exp\runs\EXP-013_lancer.sh` (copie de celui d'EXP-012, seuls les noms changent) |
| Contrôle au démarrage (message `init`) | 19 skills : `generating-pedagogical-sites` + les 18 skills intégrés à la CLI ; 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-013_v2.0_tables-hachage\` (au lancement : seulement `.claude/skills/generating-pedagogical-sites/`) |
| Prompt | `EXP-013_prompt.txt` : gabarit standard du protocole (§ 4). Copie de `EXP-005_prompt.txt` où seule la notion change (une ligne) |
| Référentiel du cours | aucun pour cette notion (pas de baseline v0, protocole § 6) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1 149 s ≈ 19 min 09 s (`duration_ms` 1 148 809 ; API 1 078 130 ms) ; 74 tours |
| Tokens | entrée 68 ; écriture en cache 186 821 ; lecture en cache 3 589 801 ; sortie 139 633 (dont réflexion 48 305) |
| Coût indiqué par la CLI | 5,01 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai). Premier lancement interrompu, non compté : 3,91 $ |
| Outils utilisés | Skill 1, Bash 5, Read 9, Grep 4, Write 38, Edit 15 ; aucun PowerShell |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres, `index.html`, `site.js`, `js/notion.js` (module `hachage.h` simulé, avec une vue des 7 cases), `js/activites.js`, `code/` (`hachage.h`, `hachage.c`, 13 programmes et leurs `.attendu`), 9 figures SVG, `socle/` identique à celui du skill ; 171 381 octets hors socle ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | aucun : premier essai complet sur cette notion |

## Incidents

1. **Premier lancement interrompu par la limite d'utilisation du forfait.** Lancé à 20:57:31Z, arrêté à 21:12:50Z (erreur 429, `usage_limit_reached`, code de sortie 1). Les 6 chapitres étaient écrits, mais `verifier_site.py` n'avait pas été lancé, et il n'y avait ni correction ni rapport final. Traité comme le premier lancement d'EXP-004 : conservé **sans évaluation** dans `C:\claude-exp\essais\EXP-013_v2.0_tables-hachage_INTERROMPU\` et `C:\claude-exp\runs\EXP-013_INTERROMPU*`, puis relancé dans un dossier vierge avec le même prompt, le même lanceur et le même skill. L'essai évalué ici est le second.
2. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py` lancé avec Bash, seul. Sortie : `SOCLE OK`.
3. **Aucun refus de permission.** Les cinq commandes Bash sont celles du skill (`preparer.py`, une fois `verifier_c.py`, trois fois `verifier_site.py`), sous la forme `python -X utf8 …` demandée.
4. **Lecture du JavaScript du socle** (écart d'EXP-010 et EXP-012 reproduit) : trois `Grep` dans `socle/js` (deux dans `moteur.js`, un dans `pages.js`), un `Grep` et une lecture partielle de `socle/css/pages.css`. `SKILL.md` dit que ces fichiers « n'ont pas à être lus ». `socle/js/activites.js`, qui lit la réponse dans `[name=r]`, n'a pas été consulté.
5. **Cycles de vérification : 3 sur 3 permis.**
   - `verifier_c.py` : 13 programmes, 0 échec, du premier coup.
   - `verifier_site.py`, 1ᵉʳ passage : 15 erreurs, toutes de même cause (à 375 px, le titre des ch. 4 à 6 élargit la page).
   - 2ᵉ passage : les mêmes 15 erreurs. L'IA avait raccourci le titre dans les pages, alors que l'en-tête est réécrit par le socle à partir de `site.js`.
   - 3ᵉ passage, après raccourcissement dans `site.js` : 0 erreur, 0 avertissement.
6. **Rapport final inexact.** Il affirme « Activités rejouées dans le navigateur : chaque correction réussit » et « aucune vérification n'a été sautée ». Or les 7 questions du site, dont les défis des ch. 1 et 3, n'ont pas de champ de réponse et ne peuvent pas être réussies (`evaluation.md`, registre n° 1). Le vérificateur du skill ne le signale pas.
7. Aucun fichier laissé hors de `site/`. Le dossier du skill n'a pas été modifié (comparaison avec le tag).
8. **Évaluation : changement de modèle.** Les notes sont proposées par une session de Claude Opus 5.6, alors que celles des essais précédents l'avaient été avant ce changement. Le modèle générateur, lui, n'a pas changé (claude-opus-5-5).
9. **Vérificateur relancé par l'évaluateur.** Dans l'environnement de la session d'évaluation, Edge ne rendait pas la page et `verifier_site.py` échouait sans rapport avec le site. Relancé sans modification avec l'environnement vidé des essais (`run.sh`), il donne 0 erreur, comme pendant l'essai (`check-v1.txt`).
