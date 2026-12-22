# Environnement de travail

Relevé du 18/12/2026 (phase 1). Toute valeur ci-dessous a été **mesurée** par une commande ; rien n'est supposé.

## 1. Système et outils

| Élément | Version relevée | Emplacement / remarque |
|---|---|---|
| Système | Windows 10 Famille 10.0.19045 | |
| PowerShell | 5.1.19041.6456 | page de codes de la console : 65001 (UTF-8) |
| Git | 2.56.0.windows.1 | `core.autocrlf = true` |
| Python | 3.13.17 | `%LOCALAPPDATA%\Programs\Python\Python313\` |
| GCC | 16.2.0 (MinGW-W64 x86_64-ucrt-posix-seh, WinLibs r3) | installé par winget (`BrechtSanders.WinLibs.POSIX.UCRT`) |
| Java / javac | OpenJDK 21.0.13.1 LTS (Microsoft) | `C:\Program Files\Microsoft\jdk-21.0.13.103-hotspot\bin\` |
| Claude Code (application) | Claude Desktop 19.28495.1 (Agent SDK 0.3.347) | utilisée pour la conception |
| Claude Code (CLI) | 2.1.339 | `C:\Users\[utilisateur]\.local\bin\claude.exe` — utilisée pour **tous les essais** (ADR-005) |
| Modèle | Claude Opus 5.5 (`claude-opus-5-5`) | |

Dépôt : racine Git `Projet-S3/pedagogical-site-generator/`, branche `main` suivie sur `origin/main`, un commit initial (`9812f85`). Le dossier de travail de Claude Code a été placé sur cette racine pendant la phase 1 (il était auparavant sur le dossier parent, qui n'est pas un dépôt Git).

## 2. Tests de compilation et d'exécution

Programmes de test minimaux (pile en C, `Deque` en Java, liste en Python), exécutés dans un dossier temporaire hors du dépôt.

| Test | Commande | Résultat observé |
|---|---|---|
| C, options strictes | `gcc -std=c11 -Wall -Wextra -pedantic -Werror` | ✅ compile, s'exécute, code retour 0 |
| C, avertissement bloquant | variable inutilisée + `-Werror` | ✅ compilation refusée (code 1) : un avertissement fait bien échouer |
| C, `assert` en échec | programme avec `assert(1==2)` | ✅ message `Assertion failed`, code retour non nul (0xC0000409) |
| C, AddressSanitizer | `-fsanitize=address` | ❌ **indisponible** : `cannot find -lasan` |
| C, UBSan (bibliothèque) | `-fsanitize=undefined` | ❌ **indisponible** : `cannot find -lubsan` |
| C, UBSan en mode « trap » | `-fsanitize=undefined -fsanitize-trap=all` | ✅ compile ; détecte un dépassement d'entier signé (arrêt « Illegal instruction », code 132) |
| Java | `javac -Xlint:all -encoding UTF-8` puis `java` | ✅ compile et s'exécute |
| Python | `python -m py_compile` puis `python` | ✅ |
| Python, bibliothèque standard | `html.parser`, `subprocess`, `shutil` | ✅ disponibles |

## 3. Limitations identifiées (Windows)

1. **Pas d'AddressSanitizer ni de bibliothèque UBSan avec MinGW.** Les fuites mémoire et accès hors limites du tas ne sont pas détectés automatiquement. Parade : tests de cas limites, `-fsanitize=undefined -fsanitize-trap=all` pour les comportements indéfinis détectables, relecture des `malloc`/`free`. Limite à déclarer dans le rapport (ADR-003).
2. **Encodage des sorties Java et Python.** Les accents sortent mal lorsque la sortie est redirigée (encodage Windows par défaut), alors que le C transmet les octets UTF-8 tels quels. Vérifié : `java -Dstdout.encoding=UTF-8` et `python -X utf8` produisent un UTF-8 correct. Le script de vérification devra utiliser ces options et décoder en UTF-8, sinon la comparaison avec la sortie attendue échouerait à tort.
3. **`python3` n'existe pas** : c'est un alias du Microsoft Store qui affiche un message d'erreur. Utiliser `python` (ou `py`).
4. **PATH figé au démarrage de Claude Code.** Une session ouverte avant l'installation des outils ne les voit pas : il faut redémarrer l'application après toute installation.
5. **Dépôt dans OneDrive.** La synchronisation peut entrer en conflit avec `.git`. Risque accepté par l'étudiant le 18/12/2026.
6. **Code retour d'un `assert` échoué** : 0xC0000409 sous Windows (et non 134 comme sous Linux). Le script doit tester « différent de 0 », pas une valeur précise.
7. **Fins de ligne** : `core.autocrlf = true` convertit LF en CRLF à l'extraction. Une sortie attendue stockée dans un fichier peut donc contenir des CRLF alors que le programme produit des LF : la comparaison doit normaliser les fins de ligne (CRLF → LF), sinon elle échoue à tort.

## 4. Extensions de Claude Code actives (inventaire)

Relevé dans `~/.claude/settings.json`, `~/.claude/plugins/installed_plugins.json`, `~/.claude/skills/` et les fichiers `hooks.json` des plugins. **Aucune configuration n'a été modifiée.**

### Plugins activés (portée utilisateur)

| Plugin | Version | Hooks | Effet possible sur les expériences |
|---|---|---|---|
| superpowers | 7.1.0 | `SessionStart` : injecte au démarrage l'obligation d'utiliser ses skills de processus | **Fort** : modifie la méthode de travail de Claude |
| ponytail | 5.3.3 | hook de démarrage observé dans cette session (« PONYTAIL MODE ACTIVE ») : pousse au minimalisme | **Fort** : peut appauvrir les sites générés |
| claude-security-plugin | 0.13.1 | `PreToolUse`, `PostToolUse` | Faible à moyen (contrôles autour des outils) |
| caveman | 1.1.2 | aucun | Faible (déclenché sur demande explicite) |
| unslop | 1.8.4 | aucun | Moyen : peut se déclencher sur la rédaction de textes |
| claude-code-setup | 1.0.1 | aucun | Faible |

### Skills synchronisés depuis claude.ai (`~/.claude/skills/synced/`)

built-in-browser, chrome-browser, computer-use, deep-research, docs, docx, google-workspace, import-memory, morning, pdf, pptx, **reviser-cours-pas-a-pas**, skill-creator, xlsx.

`reviser-cours-pas-a-pas` est thématiquement proche du projet (révision de cours, exercices guidés) : il pourrait se déclencher **à la place** de notre skill.

### Autres sources de comportement

- Pas de `~/.claude/CLAUDE.md`, pas de sous-agents ni de commandes personnelles.
- Pas de dossier `.claude/` dans le dépôt ni dans le dossier parent.
- L'application Claude Desktop ajoute ses propres consignes (outils de l'application, connecteurs Gmail, Google Drive, navigateur…). Elles ne peuvent pas être désactivées par l'utilisateur et seront **identiques** pour tous les essais si l'on reste dans la même application.

### Conséquence

Sans neutralisation, on ne pourrait pas attribuer un résultat à notre skill plutôt qu'à ces extensions. La méthode retenue est décrite dans l'ADR-005 (statut : proposé, à valider avant la phase 2).

## 5. Test de validation de l'environnement expérimental (ADR-005, ADR-006) — partie 1, sans connexion

Réalisé le 18/12/2026 après redémarrage de la machine, sans sous-agent, sans aucune génération de site. Dossier de configuration et dossier d'essai **temporaires**, hors du dépôt. Commandes lancées avec un environnement vidé (`env -i`, seules les variables système de base conservées), car le shell de l'application Desktop transmet ses propres variables (`ANTHROPIC_BASE_URL`, `CLAUDE_CODE_*`…) qui fausseraient le test.

| Vérification | Commande | Résultat observé |
|---|---|---|
| Python, GCC, Java, Javac après redémarrage | `python --version`, `gcc --version`, `java -version`, `javac -version` | ✅ mêmes versions et emplacements qu'au §1 |
| Version de la CLI | `claude --version` | ✅ 2.1.339 |
| Dossier de configuration isolé | `CLAUDE_CONFIG_DIR=<dossier vide>` puis `claude auth status` | ✅ `configDirectory` et `projectsDirectory` pointent dans le dossier dédié ; seuls `.claude.json` et `backups/` y sont créés |
| Plugins personnels absents | `claude plugin list` | ✅ aucun des six plugins du §4 ; seuls 5 plugins **intégrés** à la CLI sont actifs (`cc-plugin-agents-md`, `-plugin-authoring`, `-privacy`, `-telemetry`, `-verbs`), identiques pour tous les essais |
| Paramètres gérés (managed settings) | présence de `C:\Program Files\ClaudeCode\`, `C:\ProgramData\ClaudeCode\` | ✅ absents |
| Désactivation de la mémoire automatique | recherche dans le binaire 2.1.339 | variable `CLAUDE_CODE_DISABLE_AUTO_MEMORY` et réglage `autoMemoryEnabled` présents ; **effet non encore observé** |
| Configuration personnelle intacte | dates de `~/.claude/settings.json` et `installed_plugins.json` | ✅ non modifiés par le test |
| Connexion au compte | `claude -p "ok"` | ❌ `Not logged in` : une connexion manuelle dans le dossier dédié est nécessaire |
| Fichiers parasites dans les dossiers parents | `CLAUDE.md` ou `.claude/` dans `C:\`, `C:\Users\`, `C:\Users\[utilisateur]\` | aucun `CLAUDE.md` ; mais `C:\Users\[utilisateur]\.claude\skills\synced\` est un dossier parent de tout dossier d'essai placé sous le profil utilisateur — effet sur la découverte des skills **non vérifié** |

**Points restant à vérifier après connexion** : skills synchronisés depuis claude.ai (ADR-005 point 2), découverte d'un skill de projet (point 3), modèle et effort effectivement appliqués (point 4), absence de consignes injectées et de mémoire (points 1 et 5).

## 6. Test de validation — partie 2, après connexion (18/12/2026)

Connexion faite par l'étudiant avec `claude auth login` dans `C:\claude-exp\config` (hors profil utilisateur, hors OneDrive, hors dépôt). Trois requêtes très courtes en mode `claude -p` (`--output-format stream-json --verbose`, qui liste au démarrage les skills, plugins et serveurs MCP réellement chargés), environnement vidé comme au §5. Coût total ≈ 0,19 $. Aucun site généré.

Dossiers d'essai de test : `C:\claude-exp\essais\validation-A\` (contient un skill factice `skill-factice-validation`) et `C:\claude-exp\essais\validation-B\` (vide).

### Premier lancement, sans réglage supplémentaire

| Vérification | Résultat observé |
|---|---|
| Connexion | ✅ `loggedIn: true`, `authMethod: claude.ai` |
| Skill de projet découvert (ADR-005 point 3) | ✅ `skill-factice-validation` listé |
| Skills synchronisés depuis claude.ai (point 2) | ❌ **présents** : 15 skills `anthropic-skills:*`, dont `reviser-cours-pas-a-pas`, téléchargés dans `config\skills\synced\` |
| Connecteurs claude.ai | ❌ **chargés** : Claude Docs, Google Drive, Gmail |
| Hooks | ✅ journal de débogage : `Registered 0 hooks from 5 plugins` ; seuls les modules internes des 5 plugins intégrés sont chargés |

### Réglages ajoutés au dossier de configuration d'expérience

Fichier `C:\claude-exp\config\settings.json` (la configuration personnelle n'est pas touchée) :

```json
{
  "syncClaudeAiSkills": false,
  "syncClaudeAiPlugins": false,
  "autoMemoryEnabled": false
}
```

Variables d'environnement au lancement : `CLAUDE_CONFIG_DIR=C:\claude-exp\config`, `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`, `ENABLE_CLAUDEAI_MCP_SERVERS=false`. Le dossier `config\skills\synced\` déjà téléchargé a été supprimé une fois.

Les noms `syncClaudeAiSkills` et `syncClaudeAiPlugins` ont été trouvés dans le binaire de la CLI 2.1.339, pas dans la documentation ; leur effet est établi par les mesures ci-dessous.

### Lancements suivants, avec ces réglages

| Vérification | validation-B (vide) | validation-A (skill factice) |
|---|---|---|
| Skills synchronisés | ✅ absents, `config\skills\` reste vide | ✅ absents |
| Connecteurs claude.ai | ✅ aucun (`mcp_servers: []`) | ✅ aucun |
| Skill de projet | (aucun, attendu) | ✅ découvert |
| Plugins | 5 intégrés uniquement | 5 intégrés uniquement |
| Modèle (point 4) | ✅ `claude-opus-5-5` (demandé et utilisé) | ✅ `claude-opus-5-5` |
| Effort (point 4) | ✅ `medium` demandé, `"effort":"medium"` dans la transcription | ✅ `high` demandé, `"effort":"high"` dans la transcription |
| Mémoire et consignes injectées (points 1 et 5) | ✅ aucun dossier mémoire créé ; réponse du modèle : pas de `MEMORY.md`, pas de mémoire, pas de sortie de hook `SessionStart` | ✅ aucun dossier mémoire créé |

Chaque dossier d'essai a son propre sous-dossier dans `config\projects\` (`C--claude-exp-essais-validation-A`, `…-B`) : aucun historique partagé entre essais.

**Reste dans l'environnement, identique pour tous les essais** : 18 skills intégrés à la CLI (`design`, `dataviz`, `code-review`, `simplify`, `run`, `claude-api`…), aucun lié à la pédagogie ; les 5 plugins intégrés ; deux rappels système (adresse du compte, consignes d'attribution des commits).

### Limites de ce test

- Testé en mode non interactif (`-p`). Le mode interactif utilise les mêmes réglages et variables, mais il n'a pas été observé.
- Testé avec un environnement vidé (`env -i`). Une fenêtre PowerShell ouverte depuis le menu Démarrer n'a pas les variables de l'application Desktop, mais ce point n'a pas été mesuré.
- Les réglages de synchronisation ne sont pas documentés officiellement : à revérifier si la version de la CLI change.
