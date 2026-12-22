# Métadonnées — EXP-016

| Champ | Valeur |
|---|---|
| Date et heure | 22/12/2026, 16:00:27 → 16:23:04 (heure de Paris) |
| Notion | « arbre », notion ambiguë |
| Jeu de notions | robustesse (protocole § 3) |
| Version du skill | V2.1, tag `skill-v2.1`, extrait par `git archive`, identique à la copie de travail |
| Commit | `0979fec` (cible du tag) ; HEAD au lancement : `03ca47d` ; essai hors dépôt |
| Modèle | claude-opus-5-5, seul modèle utilisé |
| Niveau d'effort | medium |
| Environnement Claude Code | identique à EXP-015 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé, mêmes options et permissions. Les essais 016 et 017 ont été lancés en même temps, dans deux dossiers séparés |
| Dossier d'essai | `C:\claude-exp\essais\EXP-016_v2.1_arbre\` |
| Session vierge | oui |
| Mode | non interactif (`claude -p`) ; l'outil de question à l'utilisateur (`AskUserQuestion`) n'est pas dans la liste des outils disponibles |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil |
| Durée de génération | 1354 s ≈ 22 min 34 s ; 101 tours |
| Tokens | sortie 158 561 (dont réflexion 48 204) ; écriture en cache 222 135 ; lecture en cache 7 194 772 |
| Coût indiqué par la CLI | 6,39 $ (tarif public ; consommation du forfait) |
| Outils utilisés | Skill 1, Bash 7, Read 13, Grep 7, Write 43, Edit 28 |
| Production | 6 chapitres, 20 figures SVG, 27 blocs de code tous en C, 14 programmes ; copié sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` |

## Incidents

1. Code de sortie 0, sortie d'erreur vide, 0 refus de permission. Skill non modifié pendant l'essai.
2. **Écart à la règle « Outils ».** L'IA a modifié `site/js/activites.js` par une ligne `python -c`, alors que le skill réserve Bash au lancement des scripts. Elle le signale dans son rapport.
3. Trois passages de `verifier_site.py`. Le rapport annonce 37 erreurs au premier, puis 0 aux deux suivants.
4. Essai le plus long et le plus coûteux de tous (maximum précédent : 20 min 29 s et 5,13 $, EXP-003).
