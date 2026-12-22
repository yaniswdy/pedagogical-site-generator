# Métadonnées — EXP-015

| Champ | Valeur |
|---|---|
| Date et heure | 22/12/2026, 14:30:32 → 14:48:10 (heure de Paris ; 13:30:32Z → 13:48:10Z) |
| Notion | les tables de hachage, même notion qu'EXP-013 (V2.0) ; pas de baseline v0 |
| Version du skill | V2.1, tag `skill-v2.1`. Extrait par `git archive skill-v2.1`, identique à la copie de travail (fins de ligne à part) |
| Commit | `0979fec` (cible du tag `skill-v2.1`) ; HEAD au lancement : `7a4b355` (EXP-014) ; essai hors dépôt |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-013 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé (`run.sh`), mêmes options et permissions. Lanceur `C:\claude-exp\runs\EXP-015_lancer.sh` : copie de celui d'EXP-013, seuls les noms changent. Ajouts sans effet sur ce que l'IA reçoit : délai maximum de 60 min et mise en veille du PC bloquée |
| Contrôle au démarrage (message `init`) | 19 skills, 5 plugins intégrés ; `mcp_servers: []` ; `permissionMode: acceptEdits` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-015_v2.1_tables-hachage\` |
| Prompt | `EXP-015_prompt.txt`, identique octet pour octet à `EXP-013_prompt.txt` (`cmp`) |
| Session vierge | oui |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil `Skill` avec `generating-pedagogical-sites` |
| Durée de génération | 1055 s ≈ 17 min 35 s (`duration_ms` 1 055 070 ; API 1 010 684 ms) ; 72 tours |
| Tokens | entrée 64 ; écriture en cache 172 865 ; lecture en cache 2 956 009 ; sortie 130 084 (dont réflexion 36 065) |
| Coût indiqué par la CLI | 4,58 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Outils utilisés | Skill 1, Bash 4, Read 9, Grep 2, Write 46, Edit 8 |
| Langage choisi par l'IA | C exclusivement (voir `check.txt`) |
| Production | 6 chapitres (dans `chapitres/`), `index.html`, `site.js`, `js/notion.js`, `js/activites.js`, `code/` (`hachage.h`, `hachage.c`, 17 programmes et leurs `.attendu`), 179 258 octets hors socle ; `socle/` identique à celui du tag (README exclu) ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` |
| Essai répété de | même notion et même prompt qu'EXP-013 ; seule la version du skill change |

## Incidents

1. **Préparation conforme.** 2ᵉ appel d'outil, juste après le skill : `preparer.py`.
2. **Aucun incident de lancement.** Code de sortie 0, sortie d'erreur vide, 0 refus de permission. Dossier du skill non modifié pendant l'essai.
3. **Socle.** Deux recherches (`Grep`) sur la façon de dessiner un tableau ; aucun fichier JavaScript du socle lu en entier par `Read`.
4. **Cycles de vérification.** `verifier_c.py` : 0 échec, puis relancé après des retouches de l'IA (commentaires, texte, taille des caractères de la vue) : 0 échec. `verifier_site.py` : 0 erreur, 0 avertissement au premier passage ; parcours guidé 6 sur 6.
5. **Rapport final fidèle.** Il annonce que le chaînage et le hachage de texte ne sont pas simulés, et que les contre-exemples *fournis* sont refusés.
