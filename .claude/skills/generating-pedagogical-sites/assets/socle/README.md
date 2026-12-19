# Socle graphique

Ressources communes à tous les sites, copiées telles quelles. Aucune ressource réseau. Design : L'Archipel des Piliers.

| Fichier | Contenu |
|---|---|
| `css/polices.css`, `fonts/` | Six familles (Jacquard 24, Pixelify Sans, EB Garamond, IBM Plex Sans, Source Serif 4, JetBrains Mono), licences OFL dans `fonts/licences/` |
| `css/tokens.css` | Couleurs, espacements et styles de texte ; thèmes `archipel` (sombre) et `archipel-clair` |
| `css/carte.css`, `js/carte.js` | Carte de **3 à 10 niveaux** : `Socle.Archipel.mount(element, { course: { subject, title }, levels: [...] })`. La mise en page suit le nombre de niveaux ; le dernier est toujours le défi final. Hors de cette plage, l'appel est refusé |
| `css/pages.css`, `js/pages.js` | Kit des pages : en-tête, code coloré, encadrés, icônes, pile, éditeur (`Socle.Pages`) |
| `js/images.js` | Fond et atlas intégrés, à charger avant `carte.js` |
| `js/parcours.js` | Navigation et progression : relie la carte aux chapitres, enregistre, déverrouille. À charger en dernier |

Ordre de chargement : `tests/socle/site/` dans le dépôt est un site complet à prendre pour modèle ; `tests/socle/demo.html` montre chaque écran seul.

Déverrouillage : seul le premier niveau est ouvert au départ, réussir un défi ouvre le niveau suivant. La révision libre ouvre tout.

## Structure d'un site

- `site.js` définit `window.Site` : `id`, `course`, et 3 à 10 `levels` (`id`, `page`, `title`, `kind`, `min`, `text`, `points`). Le dernier est le défi final.
- `index.html` contient `<div id="carte">` et `<div id="sommaire">`, la liste des chapitres visible sans JavaScript.
- Chaque chapitre porte `data-racine="../"` sur `body` et `data-chapitre="<id>"` sur la page. Ses sections sont des `<section id data-etape data-titre>` avec l'étape `cours`, `labo`, `code` ou `defi`. Il faut **exactement un `defi`**, placé en dernier.
- Le code C s'écrit dans `<pre data-fichier="pile.c">`, lisible sans JavaScript et coloré avec.
- Le défi vérifie la réponse, puis appelle `Socle.Parcours.valider({ score: '9/10', acquis: ['…'] })`.
- Les liens internes nomment toujours le fichier (`../index.html`, jamais `../`).

Les polices ne couvrent que les caractères latins courants. Les autres symboles (→, ≤, ∑) s'affichent avec une police du système.
