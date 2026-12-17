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
| Claude Code (CLI) | 2.1.339 | `C:\Users\merab\.local\bin\claude.exe` — utilisée pour **tous les essais** (ADR-005) |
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
