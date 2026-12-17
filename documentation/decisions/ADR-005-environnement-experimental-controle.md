# ADR-005 — Neutralisation des extensions pendant les expériences

- Statut : **acceptée** le 18/12/2026 (option B) ; environnement validé par l'étudiant le 18/12/2026 après le test de validation ci-dessous
- Test de validation : fait le 18/12/2026 ([environnement.md](../environnement.md) §5 et §6). Points 1, 3, 4 et 5 validés. Point 2 en échec sans réglage ; corrigé sans toucher à claude.ai grâce à `syncClaudeAiSkills: false` (et `syncClaudeAiPlugins`, `ENABLE_CLAUDEAI_MCP_SERVERS=false`) dans le dossier de configuration d'expérience
- Date : 18/12/2026
- Origine : choix de conception [C], au service de la rigueur expérimentale

## Contexte

L'inventaire de la phase 1 ([environnement.md](../environnement.md) §4) montre que six plugins et quatorze skills synchronisés sont actifs. Deux plugins injectent des consignes à chaque session (superpowers, ponytail) et un skill (`reviser-cours-pas-a-pas`) est proche du sujet. Si on les laisse actifs, on ne peut pas attribuer un résultat à notre skill.

Ce que dit la documentation officielle (consultée le 18/12/2026) :
- `CLAUDE_CONFIG_DIR` : Claude Code y stocke réglages, historique et plugins à la place de `~/.claude` (pages *settings* et *env-vars*).
- `--bare` : désactive la découverte automatique des hooks, skills, sous-agents, serveurs MCP, mémoire et `CLAUDE.md` ; seuls les skills des dossiers `--add-dir` restent chargés.
- `--disable-slash-commands` : désactive tous les skills de la session.
- `enabledPlugins` : active ou désactive des plugins par portée de réglages (syntaxe exacte non relue).

## Options

| Option | Principe | Avantages | Inconvénients |
|---|---|---|---|
| A. Désactiver les plugins dans la configuration personnelle | `enabledPlugins` à `false` le temps des essais | Reste dans l'application Desktop | Modifie la configuration personnelle ; oublis possibles ; ne couvre pas les skills synchronisés |
| **B. CLI avec un dossier de configuration dédié** | `CLAUDE_CONFIG_DIR` pointant vers un dossier vide réservé aux expériences, Claude Code lancé en ligne de commande dans le dépôt | Ne touche pas à la configuration personnelle ; environnement identique et documentable pour tous les essais ; le skill du projet reste découvert normalement | Nouvelle connexion au compte dans ce dossier ; expériences en CLI et non dans l'application Desktop |
| C. CLI `--bare` + `--add-dir` | mode minimal | Très épuré | Comportement éloigné de l'usage réel ; découverte du skill de projet à confirmer ; authentification en mode `--bare` non vérifiée |

## Décision

**Option B.** Toutes les expériences (baseline comprise) sont lancées en CLI avec un `CLAUDE_CONFIG_DIR` dédié et vide, sans aucun plugin installé.

Avant la phase 2, un **test de validation** (sans génération de site) devra confirmer :
1. qu'aucun plugin ni hook ne se charge (aucune consigne injectée au démarrage) ;
2. que les skills synchronisés depuis claude.ai n'apparaissent pas (point **non vérifié** : ils sont liés au compte et pourraient revenir après connexion) ;
3. que le skill du projet est bien découvert une fois créé ;
4. que le modèle et le niveau d'effort peuvent être fixés et relevés ;
5. *(ajouté par [ADR-006](ADR-006-corrections-audit-phase1.md))* que la mémoire automatique de Claude Code peut être désactivée ou vidée avant chaque essai.

Si le point 2 échoue, il faudra désactiver ces skills dans les réglages de claude.ai pendant les essais, avec l'accord de l'étudiant.

## Conséquences

- Aucune modification de la configuration personnelle de l'étudiant.
- `meta.md` de chaque essai indique l'environnement utilisé (dossier de configuration, version de Claude Code).
- Les consignes propres à l'application Desktop sont absentes en CLI : la baseline et toutes les versions sont donc mesurées dans la CLI, sans mélange.
