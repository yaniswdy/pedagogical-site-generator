# Métadonnées — EXP-017

| Champ | Valeur |
|---|---|
| Date et heure | 22/12/2026, 16:00:26 → 16:00:42 (heure de Paris) |
| Notion | « la photosynthèse », hors informatique. Le protocole ne fixe pas la notion : elle a été choisie par Claude avant le lancement |
| Jeu de notions | robustesse (protocole § 3) |
| Version du skill | V2.1, tag `skill-v2.1`, extrait par `git archive`, identique à la copie de travail |
| Commit | `0979fec` (cible du tag) ; HEAD au lancement : `03ca47d` ; essai hors dépôt |
| Modèle | claude-opus-5-5, seul modèle utilisé |
| Niveau d'effort | medium |
| Environnement Claude Code | identique à EXP-015 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, environnement vidé, mêmes options et permissions. Les essais 016 et 017 ont été lancés en même temps, dans deux dossiers séparés |
| Dossier d'essai | `C:\claude-exp\essais\EXP-017_v2.1_photosynthese\` |
| Session vierge | oui |
| Mode | non interactif (`claude -p`) ; l'outil de question à l'utilisateur (`AskUserQuestion`) n'est pas dans la liste des outils disponibles |
| Skill déclenché automatiquement | **oui** : 1ᵉʳ appel d'outil |
| Durée de génération | 11,6 s ; 3 tours |
| Tokens | sortie 1 090 (dont réflexion 406) |
| Coût indiqué par la CLI | 0,11 $ (tarif public ; consommation du forfait) |
| Outils utilisés | Skill 1 |
| Production | aucun fichier : le dossier `site` n'a pas été créé |
| Trace brute | `trace-session.jsonl` |

## Incidents

1. Aucun. Code de sortie 0, sortie d'erreur vide, 0 refus de permission.
