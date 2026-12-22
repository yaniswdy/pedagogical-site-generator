# Guide d'installation et d'utilisation, skill V2.1

Ce guide explique comment installer le skill `generating-pedagogical-sites` et générer un premier site. Les commandes sont à taper dans **PowerShell**, sous Windows.

## 1. Plateformes

| Plateforme | État |
|---|---|
| Windows 10, Edge | utilisée pour tous les essais avec le skill (EXP-006 à EXP-017) |
| Windows 10, Chrome | vérification d'un site déjà généré : fonctionne. Aucune génération complète |
| Windows 11 | non essayé |
| macOS, Linux | **prévus dans les scripts** (recherche de `gcc`, de Chrome, de Chromium et d'Edge), mais jamais essayés |

## 2. Prérequis

| Outil | Rôle | Obligatoire ? |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/setup) et un compte qui y donne accès (l'offre gratuite de claude.ai ne suffit pas) | exécute le skill | oui |
| Connexion Internet | pendant la génération seulement | oui |
| Python 3, accessible par la commande `python` | lance les scripts du skill. Aucune bibliothèque à installer | oui |
| Git | télécharge le dépôt. Git for Windows fournit aussi Git Bash, utilisé pendant les essais | recommandé |
| GCC, accessible par la commande `gcc` | compile et exécute les programmes C du site | recommandé : sans lui, le code n'est pas vérifié |
| Edge, Chrome ou Chromium | contrôle les pages générées | recommandé : sans lui, l'affichage n'est pas vérifié |

Versions des essais : Python 3.13.17, GCC 16.2.0, Claude Code 2.1.339, modèle Claude Opus 5.5 avec un effort `medium`. Une autre version ou un autre modèle peut donner un résultat différent. JDK et Node.js ne sont pas nécessaires.

Pour installer les outils manquants :

```powershell
winget install --id Git.Git --exact
```

```powershell
winget install --id Python.Python.3.13 --exact
```

```powershell
winget install --id BrechtSanders.WinLibs.POSIX.UCRT --exact
```

Fermer puis rouvrir PowerShell et Claude Code, car ils ne voient pas les outils installés après leur démarrage. Vérifier ensuite :

```powershell
python --version
```

```powershell
gcc --version
```

```powershell
claude --version
```

La dernière commande concerne Claude Code en ligne de commande. Elle peut être absente si l'on utilise seulement l'application Claude Desktop.

## 3. Télécharger le skill

Choisir un dossier de travail, puis :

```powershell
git clone https://github.com/yaniswdy/pedagogical-site-generator.git
```

Le dépôt est public. Il occupe environ 260 Mo, car il contient tous les essais. Le skill seul fait environ 1 Mo.

Pour un simple essai, aucune autre installation n'est nécessaire : le skill est actif quand on ouvre Claude Code dans le dossier `pedagogical-site-generator`.

## 4. Installer le skill

Choisir **une seule** des deux installations. Lancer les commandes depuis le dossier qui contient `pedagogical-site-generator`.

### Dans un projet

Le skill n'est disponible que dans ce projet. Remplacer `mon-projet` par le dossier voulu.

```powershell
New-Item -ItemType Directory -Force ".\mon-projet\.claude\skills" | Out-Null
```

```powershell
Copy-Item -Recurse -Force ".\pedagogical-site-generator\.claude\skills\generating-pedagogical-sites" ".\mon-projet\.claude\skills\"
```

Contrôle, qui doit afficher `True` :

```powershell
Test-Path ".\mon-projet\.claude\skills\generating-pedagogical-sites\SKILL.md"
```

### Pour tous ses projets

Le skill est disponible dans tous les projets de l'utilisateur, sur cet ordinateur.

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
```

```powershell
Copy-Item -Recurse -Force ".\pedagogical-site-generator\.claude\skills\generating-pedagogical-sites" "$HOME\.claude\skills\"
```

Contrôle, qui doit afficher `True` :

```powershell
Test-Path "$HOME\.claude\skills\generating-pedagogical-sites\SKILL.md"
```

Si le skill est présent aux deux endroits, [Claude Code utilise la version personnelle](https://code.claude.com/docs/en/skills). Une ancienne copie personnelle peut donc masquer celle du projet.

### Sous macOS ou Linux (non essayé)

Les emplacements sont les mêmes : `<projet>/.claude/skills/` ou `~/.claude/skills/`. Pour l'installation personnelle :

```bash
mkdir -p ~/.claude/skills && cp -R pedagogical-site-generator/.claude/skills/generating-pedagogical-sites ~/.claude/skills/
```

La commande doit s'appeler `python` : sur certains systèmes, seule `python3` existe.

### Désinstaller

Supprimer le dossier `generating-pedagogical-sites` de l'emplacement choisi.

## 5. Générer un site

1. Ouvrir une **nouvelle session** de Claude Code dans le dossier où créer le site. En ligne de commande : se placer dans ce dossier et taper `claude`. Dans l'application Claude Desktop : choisir ce dossier dans l'onglet Code.
2. Écrire la demande, de l'une des deux façons ci-dessous.
3. Autoriser les écritures dans le dossier du site et les commandes `python` qui lancent les scripts du skill. Si la préparation est refusée, le skill s'arrête.
4. Attendre le rapport final. Les deux essais notés de la V2.1 ont pris environ 18 minutes chacun, pour environ 4,7 $ au tarif public.

### Déclenchement automatique

Il suffit de demander un site pédagogique sur une notion d'informatique. Claude reconnaît la demande et charge le skill.

```text
Génère un site web pédagogique sur la notion suivante : les tables de hachage.
Public : étudiants de deuxième année de licence d'informatique.
Le site doit proposer des explications progressives, des illustrations, des exemples de code commentés et des exercices corrigés.
Écris le site dans le dossier site.
```

C'est la demande exacte de l'essai [EXP-015](../experiments/EXP-015_v2.1_tables-hachage/prompt.md). Elle a produit [six chapitres](../experiments/EXP-015_v2.1_tables-hachage/meta.md). Une nouvelle génération donnera un site différent.

### Déclenchement manuel

Taper le nom du skill, puis la demande :

```text
/generating-pedagogical-sites les files, niveau L2, dans le dossier site-files
```

Cette forme est utile si le skill ne se déclenche pas tout seul. Elle n'a été essayée qu'au début d'une génération : tous les essais complets ont utilisé le déclenchement automatique.

### Que préciser dans la demande

- **La notion**, sans ambiguïté : « les arbres binaires de recherche » plutôt que « arbre ».
- **Le niveau**. Par défaut : L2.
- **Le dossier de sortie**. Par défaut : un dossier au nom de la notion.
- **Des documents de cours**, si besoin : donner leur chemin. Le skill suit leur vocabulaire et leurs notations. Aucun essai n'a utilisé cette possibilité.

## 6. Ouvrir le site

Double-cliquer sur `index.html` dans le dossier généré, ou :

```powershell
Start-Process ".\site\index.html"
```

- Le site fonctionne hors ligne, sans serveur.
- Pour le déplacer ou le partager, copier **tout le dossier**, pas seulement `index.html`.
- La progression est enregistrée dans le navigateur. « Réinitialiser » l'efface.
- « Révision libre » ouvre tous les niveaux. C'est pratique pour relire le site avant de le donner à des étudiants.

### Relancer les vérifications

Facultatif. Depuis le projet, avec le skill installé dans ce projet :

```powershell
python -X utf8 .claude\skills\generating-pedagogical-sites\scripts\verifier_c.py site
```

```powershell
python -X utf8 .claude\skills\generating-pedagogical-sites\scripts\verifier_site.py site
```

Avec l'installation personnelle, remplacer `.claude\skills` par `$HOME\.claude\skills`. Résultats attendus : `0 échec(s)` et `0 erreur(s)`.

## 7. Erreurs courantes

| Problème | Cause probable | Solution |
|---|---|---|
| Le skill ne se déclenche pas | mauvais emplacement, ou session ouverte avant l'installation | refaire le contrôle `Test-Path` du § 4, ouvrir une nouvelle session, puis utiliser la forme manuelle |
| `python` est introuvable ou ouvre le Microsoft Store | Python absent, ou session ouverte avant son installation | installer Python (§ 2), puis rouvrir PowerShell et Claude Code |
| Le skill s'arrête sans `SOCLE OK` | commande `python` refusée, ou copie du skill incomplète | autoriser la commande et redemander le site, ou réinstaller le skill |
| `NON VÉRIFIÉ : gcc est introuvable` | GCC absent, ou absent du `PATH` | installer GCC (§ 2) et rouvrir Claude Code. Le site existe, mais son code C n'a pas été contrôlé |
| `NON VÉRIFIÉ : aucun navigateur Chromium trouvé` | ni Edge ni Chrome détecté | installer l'un des deux, ou indiquer son chemin (ci-dessous) |
| `aucune réponse du navigateur, page NON VÉRIFIÉE` | le navigateur se ferme sans répondre aux scripts | indiquer un autre navigateur (ci-dessous) |
| Page sans style ni carte | dossier copié sans `socle/` | copier tout le dossier du site |

Pour choisir le navigateur de vérification, taper ceci **avant** de lancer `claude` ou le script dans la même fenêtre :

```powershell
$env:NAVIGATEUR = "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Cas constaté le 22/12/2026 sur le poste de développement : avec Edge 159.0.4402.72, toutes les pages ont donné « aucune réponse du navigateur ». Avec Chrome 159, le même site a passé le contrôle sans erreur. La cause n'a pas été trouvée. Firefox n'est pas pris en charge par ce contrôle.

## 8. Limites connues

- **Relecture nécessaire** : un enseignant doit relire le site avant de le donner à des étudiants. De petites erreurs scientifiques restent possibles.
- **Défis imparfaits** : quelques réponses fausses peuvent être acceptées. Il y en a eu 2 dans EXP-014 et 3 dans EXP-015.
- **Simulation, pas compilation** : le moteur des pages ne comprend qu'un petit sous-ensemble du C.
- **C uniquement**, et uniquement des notions d'informatique. Une demande hors sujet est refusée.
- **Notion ambiguë** : le skill peut choisir un sens sans que la carte l'indique (EXP-016). La question posée à l'utilisateur en mode interactif n'a pas été vérifiée.
- **Affichage** : les titres longs peuvent être coupés dans l'en-tête à 1280 px. Sans JavaScript, le cours reste lisible, mais la présentation est dégradée. Aucun essai sur un vrai téléphone.
- **Publication** : un site généré se publie tel quel sur GitHub Pages. Deux exemples sont [en ligne](https://yaniswdy.github.io/pedagogical-site-generator/). Le skill ne fait pas la publication lui-même.

Pour les mesures détaillées, voir la [synthèse finale](synthese-finale.md).
