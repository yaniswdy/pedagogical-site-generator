# Pages : structure du site et balisage

## Arborescence produite

```
<slug>/
  index.html            carte + sommaire lisible sans JavaScript
  site.js               configuration de la carte et des niveaux (JSON strict)
  chapitres/NN-<id>.html un fichier par niveau, NN = 01, 02…
  js/notion.js          description de la notion pour le moteur (references/activites.md)
  js/activites.js       montage des laboratoires, simulateurs, exercices et défis
  code/                 sources C vérifiées par GCC et sorties attendues (references/verification.md)
  socle/                copie du socle : ne pas modifier
```

Tous les liens internes sont relatifs et nomment le fichier (`../index.html`, jamais `../`).

## `site.js`

Copié par `preparer.py`. Remplace chaque `{{…}}` et garde le JSON strict : guillemets doubles, aucune virgule finale.

- `id` : identifiant unique du site (par exemple le slug). Il sépare les progressions de deux sites publiés à la même adresse.
- `course` : `subject` (petit titre au-dessus), `title`.
- `levels` : de 3 à 10 objets `{ id, page, title, kind, min, text, points }`.
  - `id` : court, sans espace, identique au `data-chapitre` de la page.
  - `kind` : nature du chapitre, par exemple « Cours, laboratoire et défi ».
  - `text` : une phrase.
  - `points` : 2 ou 3 éléments courts.
  - Le dernier niveau est le défi final.

## `index.html`

Copié par `preparer.py` :
- remplace le titre et la phrase d'accueil, qui donne le public, les prérequis et, si besoin, le sens retenu d'une notion ambiguë ;
- écris une ligne `<li>` par niveau dans `ol.lx-sommaire`, avec le même lien et le même titre que dans `site.js`.

La carte se monte d'elle-même dans `#carte`.

## Chapitre

Pars de `assets/modeles/chapitre.html` et garde l'en-tête, la structure et l'ordre des scripts. Ses règles :
- `body` porte `data-racine="../"`. Le conteneur `.lx` porte `data-chapitre="<id>"`.
- Chaque partie est une `<section id data-etape data-titre>`, et `data-etape` vaut `cours`, `labo`, `code` ou `defi`.
- Il y a autant de sections `cours` qu'il faut. Les sections `labo` et `code` sont facultatives.
- Il faut **exactement une** section `defi`, en dernier.
- `data-titre` est court : il apparaît dans la table des matières du chapitre. `data-min` (minutes) est facultatif.
- Avec JavaScript, le socle montre une section à la fois et ferme le défi tant que les sections précédentes ne sont pas lues. Sans JavaScript, tout se lit dans l'ordre.
- **Sommaire statique**, en premier dans `main` : `<nav class="lx-toc-statique" aria-label="Sections du chapitre">` (voir le modèle), avec **un lien par section, dans l'ordre**, vers `#id`, et pour texte son `data-titre`. Il sert sans JavaScript ; avec JavaScript, le socle le remplace par son propre sommaire, sans doublon. `verifier_site.py` compare ses liens aux sections.

### Composants de cours

```html
<section class="lx-article" id="…" data-etape="cours" data-titre="…">
<h1 class="lx-h1">Titre de la section</h1>
<p class="lx-lead">Phrase d'ouverture.</p>
<h2 class="lx-h2">Sous-partie</h2>
<p>Texte, <code>code en ligne</code>, <strong>mot clé</strong>.</p>
<aside class="lx-callout lx-callout--key" role="note"><p class="lx-callout-title">À retenir</p><div class="lx-callout-body"><p>…</p></div></aside>
<!-- --error : « Erreur fréquente » ; --info : « Bon à savoir » -->
<figure class="lx-figure"><svg role="img" aria-label="…" viewBox="…" width="100%">…</svg><figcaption>…</figcaption></figure>
<pre data-fichier="nom.c" data-source="../code/nom.c"><code class="language-c">…</code></pre>
<p><a href="../code/nom.c" download>Télécharger nom.c</a></p>
<div class="lx-annotated"><pre …><code class="language-c">…</code></pre><ol class="lx-notes"><li><b class="lx-n">1</b><span>Explication du repère ① …</span></li></ol></div>
<div class="lx-tableau"><table>…</table></div> <ul>…</ul> <ol>…</ol>
</section>
```

Les sections `labo` et `code` utilisent `<h1 class="lx-h1 lx-h1--s">`.

**Tableaux** : chaque `<table>` est l'enfant direct d'un `<div class="lx-tableau">`. Sur un écran étroit, le tableau défile dans ce cadre au lieu d'élargir toute la page ; un tableau hors du cadre est une erreur de `verifier_site.py`. Les tableaux n'ont pas d'autre style : réserve-les aux comparaisons courtes.

**Écran de 375 px** : le socle replie le texte et le code en ligne, et fait défiler dans leur cadre les blocs de code, les tableaux et le sommaire. N'écris aucune largeur fixe (`width="600"`, `style="width: …"`, `white-space: nowrap`) : `verifier_site.py` signale toute section qui élargit la page.

### Code affiché

- Chaque `<pre>` porte `data-fichier="nom.c"` (ou `.h`) et contient **un seul** `<code class="language-c">`. Le socle le colore. La classe déclare le langage sans JavaScript, et c'est par elle que les outils d'évaluation repèrent le code.
- Il est relié à un fichier vérifié :
  - `data-source="../code/x.c"` : le bloc est le fichier entier, à l'identique ;
  - `data-extrait="../code/x.c"` : ses lignes figurent telles quelles, à la suite, dans ce fichier, quelle que soit l'indentation.
- Seul le code de départ d'un défi à compléter porte `data-depart` à la place.
- Échappe `<`, `>` et `&` (`&lt;`, `&gt;`, `&amp;`). Les guillemets peuvent rester tels quels dans un `<pre>`.

### Exercices dans le cours

```html
<div class="lx-exo" id="exo-…">
<div class="lx-goal"><p class="lx-goal-t">Exercice</p><p>Énoncé.</p></div>
<details class="lx-indice"><summary>Indice 1</summary>…</details>
<details class="lx-correction"><summary>Correction détaillée</summary><p>…</p><pre data-fichier="…" data-extrait="../code/…"><code class="language-c">…</code></pre></details>
</div>
```

- Un exercice qui n'est pas interactif garde ce balisage : il se lit, et la correction se déplie.
- Pour le rendre interactif, monte `Socle.Defi.mount` sur le `div` (`references/activites.md`). Hors de la section `defi`, il ne compte pas pour la progression.

### Défi

Le défi suit le balisage du modèle : `section.lx-chal` contenant `div.lx-chal-brief`, avec l'énoncé (`.lx-goal`), les indices, la correction et, pour un code à compléter, un `pre data-depart`. Il est toujours monté par `Socle.Defi.mount`.

## Figures SVG

- Écris-les directement dans le HTML, sans image externe. `viewBox` est fixé, `width="100%"`, et le texte reste lisible à 375 px de large (14 px minimum à l'échelle).
- Accessibilité :
  - une figure qui porte du sens a `role="img"` et un `aria-label` qui décrit ce qu'elle montre ;
  - une figure purement décorative a `aria-hidden="true"`.
- Couleurs : les variables du thème uniquement, pour que la figure reste lisible en clair et en sombre.
  - `currentColor` et `var(--_text)` : traits et texte ;
  - `var(--_muted)` : secondaire ;
  - `var(--_acc)` : élément mis en avant ;
  - `var(--_rule)` : grilles ;
  - `var(--_raised)` et `var(--_sunk)` : fonds ;
  - `var(--_ok)`, `var(--_danger)` et `var(--_info)` : états.

  N'utilise aucune couleur en dur.
- Polices : `font-family="var(--_mono)"` pour le code, sinon celle de la page.
- Pour une opération, enchaîne plusieurs petites figures (avant, pendant, après) plutôt qu'une figure surchargée.

### Lisibilité des figures

Une figure se lit sans effort à 375 px comme sur ordinateur. Avant d'écrire les coordonnées, compte la place du texte : en police à chasse fixe, un caractère de taille 16 occupe environ 10 unités du `viewBox`.
- Tout le texte tient **dans le `viewBox`**, et le texte d'une boîte tient **dans sa boîte**, marge comprise.
- Deux étiquettes ne se recouvrent jamais, même partiellement.
- Un trait ou une flèche ne traverse pas une étiquette : il s'arrête avant, ou passe à côté. Une pointe de flèche s'arrête à quelques unités de ce qu'elle désigne.
- Un trait qui relie deux boîtes est dessiné **avant** elles dans le SVG : les boîtes, pleines, le recouvrent.
- Les noms d'une figure (fonctions, variables, champs) sont ceux du code, avec la même convention (par exemple ce que désigne « sommet »).

`verifier_site.py` mesure chaque figure dans le navigateur et donne un **avertissement** par défaut trouvé : texte hors du cadre ou de sa boîte, étiquettes superposées, trait ou pointe sur une étiquette. C'est un contrôle géométrique, qui peut se tromper : regarde chaque avertissement, corrige la figure, ou explique dans le rapport pourquoi elle est lisible.

`data-libre` sur un élément d'une figure (ou sur la figure) l'exclut de ce contrôle. Il reste **exceptionnel** : seulement pour un chevauchement voulu et lisible, par exemple une étiquette posée exprès sur une zone colorée. Il ne sert **jamais** à faire taire un défaut de lisibilité. Chaque `data-libre` est cité et justifié dans le rapport.
