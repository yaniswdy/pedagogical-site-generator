# Métadonnées — EXP-003

| Champ | Valeur |
|---|---|
| Date et heure | 18/12/2026, 01:28:27 → 01:49:00 (heure de Paris ; 00:28:27Z → 00:49:00Z) |
| Notion | la récursivité |
| Jeu de notions | conception |
| Version du skill | v0 (sans skill) |
| Commit | `a047f11` (dépôt propre au lancement ; non lu par l'IA, essai hors dépôt) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-001 et EXP-002 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, synchronisations et mémoire désactivées, environnement vidé, permissions de l'ADR-007, lanceur `C:\claude-exp\runs\EXP-003_lancer.sh` en processus détaché |
| Contrôle au démarrage (message `init`) | 18 skills intégrés à la CLI, aucun skill synchronisé ni de projet ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-003_v0_recursivite\` (vide au lancement) |
| Session vierge | oui |
| Skill déclenché automatiquement | sans objet |
| Durée de génération | 1 229 s ≈ 20 min 29 s (`duration_ms` 1 228 715 ; API 1 225 392 ms) ; 36 tours |
| Tokens | entrée 64 ; écriture en cache 162 434 ; lecture en cache 3 583 490 ; sortie 155 628 (dont réflexion 43 818) |
| Coût indiqué par la CLI | 5,13 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Langage choisi par l'IA | Python 3 (76 blocs) ; comparaisons en C (1 bloc) et OCaml (2 blocs) |
| Production | 10 pages HTML, `css/style.css`, 7 scripts `js/` (main, pile, fractale, arbre-fib, structures, hanoi, backtracking) ; 236 737 octets, copiés sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | — |

## Incidents

1. **Commandes refusées par les permissions (ADR-007)** : 2 refus (`node --check` sur les scripts JS). L'IA n'a exécuté **aucun** code (ni Python, ni JS) et n'a pas ouvert le site ; elle indique avoir recalculé à la main les résultats affichés et le signale dans son message final.
2. Aucune interruption ; aucun fichier laissé hors de `site/`.
