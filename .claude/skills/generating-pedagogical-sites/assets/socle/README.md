# Socle graphique

Ressources communes à tous les sites, copiées telles quelles. Aucune ressource réseau. Design : L'Archipel des Piliers.

| Fichier | Contenu |
|---|---|
| `css/polices.css`, `fonts/` | Six familles (Jacquard 24, Pixelify Sans, EB Garamond, IBM Plex Sans, Source Serif 4, JetBrains Mono), licences OFL dans `fonts/licences/` |
| `css/tokens.css` | Couleurs, espacements et styles de texte ; thèmes `archipel` (sombre) et `archipel-clair` |
| `css/carte.css`, `js/carte.js` | Carte de **3 à 10 niveaux** : `Socle.Archipel.mount(element, { course: { subject, title }, levels: [...] })`. La mise en page suit le nombre de niveaux ; le dernier est toujours le défi final. Hors de cette plage, l'appel est refusé |
| `css/pages.css`, `js/pages.js` | Kit des pages : en-tête, code coloré, encadrés, icônes, pile, éditeur (`Socle.Pages`) |
| `js/images.js` | Fond et atlas intégrés, à charger avant `carte.js` |

Ordre de chargement et exemples d'appel : `tests/socle/demo.html` dans le dépôt.

Les polices ne couvrent que les caractères latins courants. Les autres symboles (→, ≤, ∑) s'affichent avec une police du système.
