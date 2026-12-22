# Socle graphique

Ressources communes à tous les sites, copiées telles quelles. Aucune ressource réseau. Design : L'Archipel des Piliers.

| Fichier | Contenu |
|---|---|
| `css/polices.css`, `fonts/` | Six familles (Jacquard 24, Pixelify Sans, EB Garamond, IBM Plex Sans, Source Serif 4, JetBrains Mono), licences OFL dans `fonts/licences/` |
| `css/tokens.css` | Couleurs, espacements et styles de texte ; thèmes `archipel` (sombre) et `archipel-clair` |
| `css/carte.css`, `js/carte.js` | Carte de **3 à 10 niveaux** : `Socle.Archipel.mount(element, { course: { subject, title }, levels: [...] })`. La mise en page suit le nombre de niveaux ; le dernier est toujours le défi final. Hors de cette plage, l'appel est refusé |
| `css/pages.css`, `js/pages.js` | Kit des pages : en-tête, code coloré, encadrés, icônes, pile, éditeur (`Socle.Pages`) |
| `js/images.js` | Fond et atlas intégrés, à charger avant `carte.js` |
| `js/moteur.js` | Moteur de simulation, sans affichage (`Socle.Moteur`) |
| `js/simulateur.js` | Atelier de simulation : éditeur, commandes, variables, vue, console (`Socle.Simulateur`). À charger après `vues.js` |
| `js/vues.js` | Vues animées de l'état : pile, objets reliés par des pointeurs, appels, variables (`Socle.Vues`). À charger après `moteur.js` |
| `js/activites.js` | Laboratoires (`Socle.Labo`), exercices et défis (`Socle.Defi`). À charger après `simulateur.js` |
| `js/parcours.js` | Navigation et progression : relie la carte aux chapitres, enregistre, déverrouille. À charger en dernier |

Ordre de chargement et modèles de pages : `assets/modeles/` et `references/pages.md` du skill.

Déverrouillage : seul le premier niveau est ouvert au départ, réussir un défi ouvre le niveau suivant. La révision libre ouvre tout.

## Structure d'un site

- `site.js` définit `window.Site` : `id`, `course`, et 3 à 10 `levels` (`id`, `page`, `title`, `kind`, `min`, `text`, `points`). Le dernier est le défi final.
- `index.html` contient `<div id="carte">` et `<div id="sommaire">`, la liste des chapitres visible sans JavaScript.
- Chaque chapitre porte `data-racine="../"` sur `body` et `data-chapitre="<id>"` sur la page. Ses sections sont des `<section id data-etape data-titre>` avec l'étape `cours`, `labo`, `code` ou `defi`. Il faut **exactement un `defi`**, placé en dernier.
- Le code C s'écrit dans `<pre data-fichier="exemple.c">`, lisible sans JavaScript et coloré avec.
- Le défi vérifie la réponse, puis appelle `Socle.Parcours.valider({ score: '9/10', acquis: ['…'] })`.
- Les liens internes nomment toujours le fichier (`../index.html`, jamais `../`).

Les polices ne couvrent que les caractères latins courants. Les autres symboles (→, ≤, ∑) s'affichent avec une police du système.

## Simulation

Le moteur rejoue un **petit sous-ensemble du C**, étape par étape. Ce n'est ni un compilateur ni un interpréteur C complet, et l'atelier l'affiche toujours. Ce qu'il ne connaît pas est refusé avant l'exécution, avec la ligne et la raison.

```js
Socle.Simulateur.mount(element, { code: '…', fichier: 'main.c', notion: maNotion });
```

**Pris en charge** : `int`, `bool`, les structures de la notion et les pointeurs simples vers elles ; déclarations, `=`, `+= -= *= /= %=`, `i++;`, calculs, comparaisons, `&& || !`, `.`, `->`, `&` ; `printf` avec `%d` ; et, selon `instructions` : `'si'` (`if`/`else`), `'boucles'` (`while`, `for`, `break`), `'fonctions'` (fonctions de l'élève, récursivité), `'memoire'` (`malloc(sizeof(Type))`, `free`).

**Refusé** : tableaux dans le code, `char`, réels, `*p`, `? :`, `switch`, `do`, `continue`, conversions, `#define`, variables globales, copie de structures, `scanf`, et tout calcul dont l'ordre n'est pas fixé par le C.

**Arrêts pendant l'exécution** : variable sans valeur, division par zéro, dépassement d'un `int`, pointeur `NULL` ou libéré, double `free`, `return` manquant, plus de 2000 étapes ou de 100 appels imbriqués (réglables avec `reglages: { etapes, profondeur }`).

### Décrire une notion

Le moteur ne connaît aucune notion. Chaque activité lui fournit la sienne (procédure et exemple : `references/activites.md` du skill) :

```js
{ entete: 'ma_notion.h', inclut: ['stdio.h'], constantes: { MAX: 6 }, instructions: ['si', 'boucles'],
  types: { MonType: { valeur: 'int', suivant: 'MonType *' } },
  operations: { modifier: { params: ['MonType *', 'int'], retour: 'bool', role: 'phrase courte',
    executer: function (ctx, p, v) { ctx.exister(p).champs.valeur = v; ctx.expliquer('…'); return true; } } },
  vue: function (hote, Pages) { return { afficher: function (etape) { /* null = état initial */ } }; } }
```

- `ctx` : `expliquer(phrase)`, `afficher(sortie)`, `signaler('refus')` (opération permise mais sans effet, comme une pile pleine) ou `signaler('lecture')`, `invalide(message)` pour une opération interdite, `exister(objet, nom)`, `allouer(type)`, `liberer(objet)`.
- `&variable` transmet la structure (`.champs`) ; `&pointeur` transmet la case du pointeur (`.v`). `pure: true` : l'opération ne modifie rien.
- **Écrire aussi la version C réelle de chaque opération, et comparer les deux avec GCC.** Le moteur ne peut pas deviner qu'une opération est mal décrite.

## Laboratoires, exercices et défis

Tout passe par un programme C rejoué par le moteur : un bouton de laboratoire ajoute une instruction, un défi juge l'état final. Aucune notion ne recalcule un état de son côté. Procédure et règles de cohérence : `references/activites.md` du skill.

Ordre : `pages.js`, `moteur.js`, `vues.js`, `simulateur.js`, `activites.js`, les notions et activités du site, `site.js`, puis `parcours.js`.

**Vues** (une notion peut aussi écrire la sienne) :

- `Socle.Vues.pile(hote, { type, donnees, taille, cap, grand })` : tableau rempli jusqu'à un sommet, une colonne par variable de ce type.
- `Socle.Vues.liens(hote, { type, valeur, liens: ['suivant'], titre })` : objets, flèches et pointeurs, avec `NULL`, mémoire libérée et objets inaccessibles.
- `Socle.Vues.appels(hote, { titre })` : appels en cours et valeurs renvoyées.

**Laboratoire** : `Socle.Labo.mount(section, { titre, intro, notion, avant, apres, champs, operations, etat, variables, simulateur })`

- `avant` est le programme jusqu'à l'endroit où les boutons ajoutent leurs instructions. `operations: [{ titre, code: 'empiler(&p, {v});', icone, pas }]`, où `{v}` est le champ `v`. `pas: true` laisse l'étudiant avancer lui-même dans les étapes.
- `apres` s'exécute après chaque opération, mais la vue montre l'état d'avant `apres` : libérer la mémoire à la fin ne vide pas le dessin.
- `simulateur` : atelier qui reçoit le programme construit (« Modifier ce programme »).
- Le contenu de la section, une explication fixe de chaque opération, sert sans JavaScript ; le laboratoire le remplace.

**Simulateur dans une page** : sans `code`, `Socle.Simulateur.mount(section, { notion })` prend la place du premier `<pre data-fichier>`.

**Exercice ou défi** : `Socle.Defi.mount(element, options)`. L'énoncé (`.lx-goal`), les indices (`details.lx-indice`) et la correction (`details.lx-correction`) s'écrivent dans la page et restent lisibles sans JavaScript.

| Forme | Options |
|---|---|
| Question (champs nommés `r` ; sans champ dans la page, un champ texte est ajouté) | `reponse`, `retours: { 'réponse fausse': 'explication' }`, `programme` à rejouer après la bonne réponse |
| Suite d'appels | `avant`, `appels: [{ code }]`, `champs`, `max`, `cible`, `verifier(etape)` qui renvoie la liste des raisons d'échec |
| Code à écrire (`pre[data-depart]`) | `cas: [{ nom, suite, sortie, verifier, aide }]` : `suite` est ajoutée au code de l'élève et contient `main`. Facultatif : `fonction`, `exigences` (`recursive`, `terminale`, `sans-boucle`, `sans-allocation`, `appelle:x`, `n-appelle-pas:x`, contrôlées sur la forme du code après les cas) et `contreExemples: [{ code, raison }]`, solutions à refuser (lues par `verifier_site.py`) ; `Socle.Defi.examiner(options, code)` juge un code sans rien afficher |

- Options communes : `notion`, `variables`, `explication`, `acquis`. Pour interdire les boucles, retirer `'boucles'` des `instructions` de la notion.
- Dans une section `data-etape="defi"`, réussir valide le niveau. Ailleurs, c'est un exercice, sans effet sur la progression.
- Score : 10, moins 1 par indice (les essais faux ne coûtent rien), moins 4 si la correction est ouverte avant de réussir, 1 au minimum. La correction est proposée après le dernier indice ou trois essais faux.
- Prévoir plusieurs `cas`, dont les cas limites : un seul laisserait passer une réponse écrite en dur.
