# Rapport de projet, sources LaTeX

Sources complètes du rapport. Toutes les ressources sont dans ce dossier : textes, images, graphiques et copie de `SKILL.md` (V2.1).

## Compiler avec Overleaf

1. Compresser le contenu de ce dossier dans une archive `.zip`.
2. Dans Overleaf : **New Project**, puis **Upload Project**, et choisir l'archive.
3. Vérifier dans les réglages du projet que le compilateur est **pdfLaTeX** et que le document principal est `main.tex`.
4. Cliquer sur **Recompile**.

## Compiler sur son ordinateur

Il faut une distribution LaTeX (TeX Live ou MiKTeX) avec `latexmk`. Depuis ce dossier :

```powershell
latexmk -pdf main.tex
```

Sans `latexmk`, lancer trois fois `pdflatex main.tex` : le sommaire et les renvois ont besoin de plusieurs passages. Le résultat est `main.pdf`. Version essayée : TeX Live 2026, sous Windows 10.

## Version publique et version personnelle

Sans autre fichier, la page de garde ne contient aucune donnée personnelle (`config-publique.tex`).

Pour la version à rendre :

1. Copier **tout ce dossier hors du dépôt**.
2. Dans la copie, renommer `personnel.exemple.tex` en `personnel.tex` et le compléter (nom, numéro étudiant, enseignant, UE).
3. Compiler la copie. `personnel.tex` est lu automatiquement.

Ne jamais ajouter `personnel.tex` ni le PDF personnel au dépôt. Le fichier `.gitignore` les écarte. Sur Overleaf, garder le projet privé et ne pas le relier à GitHub.

## Organisation

| Fichier ou dossier | Contenu |
|---|---|
| `main.tex` | document principal |
| `preambule.tex` | polices, page, couleurs, tableaux, fiches et autres composants |
| `config-publique.tex` | valeurs publiques de la page de garde |
| `personnel.exemple.tex` | modèle de la configuration personnelle |
| `parties/` | page de garde, huit parties, bibliographie et annexes |
| `figures/` | captures (`.jpg`) et graphiques dessinés avec TikZ (`.tex`) |
| `code/SKILL.md` | texte du skill V2.1, imprimé au § 4.3 |

Le sommaire, les numéros de pages, de tableaux et de figures, et les renvois sont calculés à la compilation.
