---
name: generating-pedagogical-sites
description: Génère un site pédagogique statique et complet (carte de progression, cours, illustrations SVG, laboratoires interactifs, code C simulé, exercices et défis corrigés) sur une notion d'informatique enseignée en C, à partir de la notion, du niveau de l'étudiant et d'éventuels documents de cours. À utiliser quand on demande un site, un cours en ligne ou un support pédagogique interactif sur une notion d'informatique.
---

# Générer un site pédagogique

Entrée : une notion en texte libre, un niveau (par défaut L2), d'éventuels documents de cours.
Sortie : le dossier demandé par l'utilisateur, ou à défaut `<slug-de-la-notion>/`, dans le dossier courant (noté `<site>` ci-dessous). Il contient un site statique qui s'ouvre par double-clic, fonctionne hors ligne et se publie tel quel sur GitHub Pages.

Le skill fournit le **socle** (`assets/socle/`) : design, carte, navigation, progression, moteur de simulation, vues animées, laboratoires et défis. Il ne contient **aucun cours** : tu écris le contenu et tu configures les composants pour la notion. Ne modifie jamais les fichiers du socle et ne recrée pas son design.

## Règles permanentes

- **C uniquement** pour tout contenu de programmation : explications, exemples, exercices, corrections. HTML, CSS et JavaScript servent seulement à réaliser le site.
- **Honnêteté** : la simulation rejoue un petit sous-ensemble du C. Ne la présente jamais comme une compilation ni comme une exécution réelle. Le vrai code est compilé et exécuté par GCC (`scripts/verifier_c.py`).
- **Sans JavaScript**, tout l'essentiel reste lisible : sommaire, cours, figures, code, énoncés, indices, corrections, explication fixe de chaque laboratoire. Le JavaScript n'ajoute que l'interaction.
- **Aucune ressource réseau** : pas de CDN, de police ou d'image distante.
- Pas de `eval`, ni de `new Function`, ni d'exécution de texte saisi comme du JavaScript.
- **Outils**, dès la première action :
  - lis avec Read, cherche avec Grep ou Glob, écris avec Write ou Edit, uniquement dans `<site>/` ;
  - Bash sert **seulement** à lancer `python -X utf8 <script> …`, une commande par appel. Jamais `cd`, `&&`, `|`, `;`, `cat`, `ls`, `wc`, `grep`, `sed`, PowerShell, ni un navigateur lancé directement ;
  - le rendu se contrôle avec `verifier_site.py`, jamais par une capture d'écran ;
  - le socle s'utilise à partir de `references/` : ses fichiers JavaScript n'ont pas à être lus.
- **Refus de permission** : un appel refusé ne se relance ni tel quel, ni sous une autre forme, ni avec un autre outil. Note-le pour le rapport avec ce qui n'a pas pu être fait, puis continue sans lui ; à l'étape 2, arrête. Il n'y a aucune exception.
- Les résultats de vérification que tu rapportes sont ceux que les scripts ont réellement affichés. Une vérification impossible, par exemple un outil absent ou une commande refusée, est signalée comme **non vérifiée**. Ne contourne jamais un refus de permission.

## Processus

### 1. Cadrer

- La notion doit relever de l'informatique. Sinon, refuse en expliquant pourquoi.
- Si elle est ambiguë et qu'un dialogue est possible, pose la question. Sinon, retiens le sens compatible avec un cours de C et annonce-le sur la page d'accueil.
- Lis les documents de cours fournis : ils fixent le vocabulaire, les notations et le périmètre. En cas de désaccord avec tes connaissances, suis le document et signale l'écart dans ton rapport final.

### 2. Préparer le dossier, avant tout le reste

Avant de lire les références et d'écrire le moindre fichier, lance avec Bash :

```
python -X utf8 <dossier du skill>/scripts/preparer.py <site>
```

- La commande copie le socle dans `<site>/socle/` et pose les modèles `index.html` et `site.js`. Le modèle de chapitre est dans `assets/modeles/chapitre.html`.
- Elle vérifie ensuite la copie et termine par `SOCLE OK` ou par `SOCLE ABSENT OU INCOMPLET`.
- **Si la commande est refusée, échoue ou n'affiche pas `SOCLE OK`, arrête la génération.**
  - N'écris aucun fichier et ne lis pas les références.
  - Rends compte en quelques lignes : la commande, le message obtenu, et ce que l'utilisateur doit faire, c'est-à-dire autoriser la commande ou la lancer lui-même, puis redemander le site.
  - Sans socle, le site ne s'affiche pas et ne peut pas être vérifié.

### 3. Construire la progression

Lis `references/pedagogie.md`. Établis un plan de **3 à 10 chapitres**. Pour chaque chapitre, précise :
- ses objectifs ;
- les parties du noyau qu'il couvre ;
- ses figures ;
- ses exemples C ;
- ses exercices ;
- son laboratoire et son code modifiable, s'il y en a ;
- son défi, obligatoire.

Le dernier chapitre porte le défi final.

Avant de garder une activité interactive, vérifie qu'elle tient dans les capacités du moteur : lis la section « Ce que le moteur accepte » de `references/activites.md`. Ce qui n'y tient pas devient une figure fixe ou un exercice corrigé sans simulation. Ne force jamais le moteur et ne l'étends pas.

### 4. Écrire et vérifier le C d'abord

Dans `<site>/code/`, écris :
- la version C réelle des opérations de la notion (`notion.h`, `notion.c`) ;
- chaque programme complet montré ou téléchargeable, avec sa sortie attendue `<nom>.attendu` ;
- un programme de test pour chaque correction d'exercice et de défi.

Les conventions sont dans `references/verification.md`. Lance ensuite :

```
python -X utf8 <dossier du skill>/scripts/verifier_c.py <site>
```

Corrige jusqu'à zéro échec, en **3 cycles au plus** (voir l'étape 6). Les extraits affichés dans les pages sont recopiés depuis ces fichiers, jamais réécrits à la main.

### 5. Écrire le site

- `site.js` et `index.html` : la carte et le sommaire visible sans JavaScript (`references/pages.md`).
- `chapitres/NN-<id>.html` : les cours, figures SVG, exemples, exercices et le défi, à partir du modèle et des composants de `references/pages.md`.
- `js/notion.js` et `js/activites.js` : la description de la notion pour le moteur, puis les laboratoires, les simulateurs, les exercices interactifs et les défis (`references/activites.md`). La notion décrite en JavaScript reproduit exactement `code/notion.c`.

### 6. Vérifier et corriger

```
python -X utf8 <dossier du skill>/scripts/verifier_c.py <site>
python -X utf8 <dossier du skill>/scripts/verifier_site.py <site>
```

- Corrige chaque erreur, puis relance les deux scripts jusqu'à zéro erreur, en **3 cycles au plus** (vérifier, corriger, revérifier). Au-delà, ne relance plus : livre le site et liste les erreurs restantes dans le rapport. Ne réécris pas un chapitre entier pour une erreur locale.
- Examine chaque avertissement : corrige-le, ou justifie-le dans le rapport.
- La ligne « parcours guidé » doit annoncer tous les niveaux réussis depuis la carte. Sinon, le site n'est pas utilisable : corrige-le en premier.
- Fais ensuite la relecture humaine décrite dans `references/verification.md` : exactitude scientifique, complexités, cas limites, analogies, et la **liste de cohérence** entre texte, figures, code et corrections, que tu reportes dans le rapport.
- Chaque défi « code à écrire » a des `contreExemples` : des solutions fausses mais plausibles, que ses cas refusent.
- Chaque contrainte de méthode d'un énoncé (récursif, terminal, sans boucle…) est vérifiée par le défi (`exigences` et `contreExemples`, `references/activites.md`) ou annoncée dans la page comme non vérifiée.

Si un défaut vient du socle lui-même, ne le modifie pas : signale-le.

### 7. Rendre compte

Termine par un rapport court :
- le dossier produit, les chapitres et les activités ;
- la sortie résumée des deux scripts, et la liste de cohérence remplie ;
- les refus de permission rencontrés et ce qui n'a pas été fait ;
- les vérifications **non faites** et leur raison ;
- les écarts avec les documents fournis ;
- les limites connues : par exemple, des défis jugés sur quelques cas, ce qui ne prouve pas que l'algorithme est correct en général.

## Références, à lire au moment indiqué

| Fichier | Quand |
|---|---|
| `references/pedagogie.md` | étape 3 : plan, noyau obligatoire, règles de contenu |
| `references/pages.md` | étape 5 : structure du site, balisage des chapitres, composants, figures SVG |
| `references/activites.md` | étapes 3 et 5 : capacités du moteur, description d'une notion, laboratoires, défis |
| `references/verification.md` | étapes 4 et 6 : conventions du code, contrôles des scripts, relecture, rapport |
| `assets/socle/README.md` | au besoin : détail complet des interfaces du socle |
