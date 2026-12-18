# Métadonnées — EXP-004

| Champ | Valeur |
|---|---|
| Date et heure | 18/12/2026, 18:07:59 → 18:22:38 (heure de Paris ; 17:07:59Z → 17:22:38Z) |
| Notion | les arbres binaires de recherche |
| Jeu de notions | test (comparaison sur notions inédites, protocole §6) |
| Version du skill | v0 (sans skill) |
| Commit | `9350072` (dépôt propre au lancement ; non lu par l'IA, essai hors dépôt) |
| Modèle | claude-opus-5-5 (demandé par `--model` ; seul modèle dans `modelUsage`) |
| Niveau d'effort | medium (`--effort medium`, ADR-007) |
| Environnement Claude Code | identique à EXP-001, EXP-002 et EXP-003 : CLI 2.1.339, `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, synchronisations et mémoire désactivées, environnement vidé, permissions de l'ADR-007, lanceur `C:\claude-exp\runs\EXP-004_lancer.sh` en processus détaché |
| Contrôle au démarrage (message `init`) | 18 skills intégrés à la CLI, aucun skill synchronisé ni de projet ; 5 plugins intégrés ; `mcp_servers: []` |
| Dossier d'essai | `C:\claude-exp\essais\EXP-004_v0_abr\` (vide au lancement) |
| Session vierge | oui |
| Skill déclenché automatiquement | sans objet |
| Durée de génération | 874 s ≈ 14 min 34 s (`duration_ms` 874 423 ; API 870 922 ms) ; 35 tours |
| Tokens | entrée 62 ; écriture en cache 121 620 ; lecture en cache 2 911 154 ; sortie 111 617 (dont réflexion 21 357) |
| Coût indiqué par la CLI | 3,79 $ (`total_cost_usd`, tarif public ; consommation du forfait claude.ai) |
| Langage choisi par l'IA | Python (21 blocs) et C (15 blocs), en onglets |
| Production | 9 pages HTML, `css/style.css`, `js/arbre.js`, `js/main.js`, `js/visualiseur.js` ; 177 078 octets, copiés sans modification (`diff -r` identique) |
| Trace brute | `trace-session.jsonl` ; résumé obtenu par `outils/resume_session.py` |
| Essai répété de | — |

## Incidents

1. **Premier lancement interrompu par la limite d'utilisation du forfait.** Lancé à 01:07:48Z, arrêté à 01:19:03Z (erreur 429, `usage_limit_reached`, code de sortie 1). Site partiel (6 pages, pas de message final), conservé sans évaluation dans `C:\claude-exp\essais\EXP-004_v0_abr_INTERROMPU\` et `C:\claude-exp\runs\EXP-004_INTERROMPU*`. L'essai a été relancé dans un dossier vierge, aux mêmes conditions.
2. **Commandes refusées par les permissions (ADR-007)** : 4 refus, tous pour `node` (syntaxe JavaScript et script de contrôle écrit par l'IA). L'IA n'a ni compilé, ni exécuté son code, ni ouvert le site ; elle le signale et précise que « le rendu des figures » reste à contrôler. C'est là que se trouve le défaut principal (erreur n° 1).
3. **Outil de vérification complété après l'essai** : `outils/verifier_site.py` ne lisait pas le langage déclaré par `data-lang` sur `<pre>`. Corrigé et testé ; les blocs extraits d'EXP-001 à EXP-003 sont inchangés.
