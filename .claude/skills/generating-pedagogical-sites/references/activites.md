# Activités : moteur, notion, laboratoires, simulateurs, défis

Tout passe par **un programme C rejoué par le moteur** du socle (`Socle.Moteur`) :
- un bouton de laboratoire ajoute une instruction au programme ;
- un simulateur exécute le code de l'étudiant ;
- un défi juge l'état final.

Aucune activité ne calcule un état de son côté. Le détail complet des interfaces est dans `assets/socle/README.md`.

## Ce que le moteur accepte

C'est un **petit sous-ensemble du C**, ni compilateur ni interpréteur complet. Ce qu'il ne connaît pas est refusé avant l'exécution, avec la ligne et la raison, et l'interface affiche toujours que c'est une simulation.

| Catégorie | Contenu |
|---|---|
| **Accepté** | les types `int` et `bool`, les structures de la notion et les pointeurs simples vers elles |
| | les déclarations, `=`, `+= -= *= /= %=`, `i++;`, `i--;`, les calculs `+ - * / %` et les comparaisons |
| | les opérateurs `&& || !`, `.`, `->` et `&` |
| | `printf` avec `%d` seulement, et `return` |
| | les fonctions de la notion (ci-dessous) |
| **Selon `instructions`** | `'si'` : `if` et `else` |
| | `'boucles'` : `while`, `for` et `break` |
| | `'fonctions'` : fonctions écrites par l'étudiant, y compris récursives |
| | `'memoire'` : `malloc(sizeof(Type))` et `free` |
| **Refusé** | les tableaux dans le code (un champ de structure peut en être un), `char`, les chaînes autres que le format de `printf`, les réels |
| | `*p`, `? :`, `switch`, `do`, `continue`, les conversions, `#define`, les variables globales |
| | la copie de structures, `scanf`, et tout calcul dont l'ordre n'est pas fixé par le C |
| **Arrêts expliqués** | variable sans valeur, division par zéro, dépassement d'`int`, pointeur `NULL` ou libéré, double `free`, `return` manquant |
| | plus de 2000 étapes ou de 100 appels imbriqués (`reglages: { etapes, profondeur }`) |

Une activité qui sortirait de ce cadre ne se simule pas : fais-en une figure fixe, un exercice corrigé, ou un défi de forme « question ». N'écris jamais de code de site qui contourne le moteur.

## 1. Décrire la notion : `js/notion.js`

Le moteur ne connaît aucune notion. Décris la tienne en reproduisant **exactement** les fonctions de `code/<notion>.c`.

```js
window.Notion = {
  entete: 'compte.h',                  // le #include "…" des programmes ; même nom que dans code/
  inclut: ['stdbool.h', 'stdio.h'],    // en-têtes standard permis
  constantes: { },                     // valeurs entières nommées, si l'en-tête en définit
  instructions: ['si', 'fonctions'],   // le moins possible : ce que les activités demandent
  types: { Compte: { solde: 'int', plafond: 'int' } },  // champs : 'int', 'int[6]' (tableau de taille fixe), 'Type *'
  operations: {
    ouvrir: { params: ['Compte *', 'int'], role: 'ouvre un compte vide',
      executer: function (s, c, p) { var x = s.exister(c).champs; x.solde = 0; x.plafond = p; s.expliquer('Le solde passe à 0, le plafond à ' + p + '.'); } },
    deposer: { params: ['Compte *', 'int'], retour: 'bool', role: 'ajoute v au solde, sauf au-delà du plafond',
      executer: function (s, c, v) {
        var x = s.exister(c).champs;
        if (x.solde === undefined) s.invalide('Le compte est utilisé avant `ouvrir`.');
        if (x.solde + v > x.plafond) { s.signaler('refus'); s.expliquer('Dépôt refusé : le plafond serait dépassé.'); return false; }
        x.solde += v; s.expliquer('Le solde passe à ' + x.solde + '.'); return true; } },
    solde: { params: ['Compte *'], retour: 'int', pure: true, role: 'lit le solde',
      executer: function (s, c) { s.signaler('lecture'); return s.exister(c).champs.solde; } }
  },
  vue: function (hote, P) {                                    // vue écrite pour la notion (voir plus bas)
    var d = P.el('p', 'lx-lead'); hote.appendChild(d);
    return { afficher: function (e) {
      var v = e && e.appels[0].variables.filter(function (x) { return x.type === 'Compte'; })[0];
      d.textContent = v && v.champs.solde !== undefined ? 'Solde : ' + v.champs.solde + ' / ' + v.champs.plafond : 'Compte non ouvert'; } };
  }
};
```

L'exemple ci-dessus, un compte avec dépôt plafonné, ne sert qu'à montrer la forme. Ne le reprends pas.

- **Arguments reçus par `executer(s, …)`** :
  - `&variable` d'un type de la notion donne l'objet (`.champs`) ;
  - un pointeur donne l'objet désigné, ou `null` ;
  - `&pointeur` (paramètre `Type **`) donne la case du pointeur (`.v` pour la lire ou l'écrire, `.nom`) ;
  - un `int` donne un nombre.
- **`s`, le contexte** :

  | Fonction | Rôle |
  |---|---|
  | `expliquer(phrase)` | explication de l'étape ; ``` `code` ``` est mis en forme |
  | `afficher(texte)` | ajoute à la sortie standard, comme `printf` |
  | `signaler('refus')` | l'opération est permise mais sans effet (structure pleine…) |
  | `signaler('lecture')` | l'opération lit sans modifier |
  | `invalide(message)` | arrête : ce que le C réel ferait serait une erreur ou un comportement indéfini. Dis lequel |
  | `exister(objet, nom)` | arrête proprement si l'objet est `NULL` ou libéré, et le renvoie sinon |
  | `allouer('Type')` | crée un objet sur le tas |
  | `liberer(objet)` | le libère |

- `pure: true` : l'opération ne modifie rien.
- Un champ jamais écrit vaut `undefined`. Teste-le et explique, comme le C, que sa valeur est indéterminée.
- **Vue de l'état**, que le simulateur, le laboratoire et le défi affichent :
  - `Socle.Vues.pile(hote, { type, donnees, taille, cap, grand })` : tableau rempli jusqu'à un indice ;
  - `Socle.Vues.liens(hote, { type, valeur, liens: ['champ pointeur', …], titre })` : objets, flèches, `NULL`, mémoire libérée, objets inaccessibles ;
  - `Socle.Vues.appels(hote, { titre })` : pile des appels et valeurs renvoyées.

  Sinon, écris ta propre vue : `function (hote, Pages) { return { afficher: function (etape) { … } }; }`. Ici `etape` vaut `null` pour l'état initial ; dessine avec `Pages.el` et les classes du socle, sans couleur en dur.
- Pour un chapitre qui demande d'autres règles, dérive la notion sans la recopier : `Object.assign({}, Notion, { instructions: ['si'] })`. Par exemple, pour interdire les boucles, retire `'boucles'`.

### L'objet `etape` lu par `etat` et `verifier`

`{ appels: [{ nom, titre, variables: [{ nom, type, valeur | id + champs }] }], tas: [{ id, type, champs, libere }], sortie, fini, erreur, changements, signal, valeur }`

- `appels[0]` est `main`.
- Une variable d'un type de la notion a ses `champs`. Une autre a sa `valeur`.
- Un pointeur vaut `null`, `{ vers: id, perdu, libere }` ou `undefined` s'il n'est pas initialisé. `libere` : la zone désignée a été rendue par `free` ; `perdu` : elle n'existe plus.
- Les vues du socle nomment ce qu'elles montrent avec les noms de la notion : la vue `pile` affiche le nom du champ `taille` comme compteur. Le cours emploie le même mot et la même convention.

Écris de petites fonctions d'accès, par exemple `function variable(e, nom) { return e.appels[0].variables.filter(function (v) { return v.nom === nom; })[0]; }`.

## 2. Monter les activités : `js/activites.js`

Une fonction par chapitre, choisie par `data-chapitre`. Les énoncés, indices et corrections restent dans le HTML.

```js
(function () {
  'use strict';
  var N = window.Notion, $ = function (s) { return document.querySelector(s); };
  var chapitres = {
    '<id du niveau>': function () { /* montages de ce chapitre */ }
  };
  var f = chapitres[$('[data-chapitre]').getAttribute('data-chapitre')]; if (f) f();
})();
```

### Simulateur : section `code`

```js
var programme = $('#code pre').textContent;          // à lire AVANT le montage : l'atelier remplace le <pre>
var sim = Socle.Simulateur.mount($('#code'), { notion: N });
```

- L'atelier remplace le premier `pre[data-fichier]` de la section : éditeur, pas à pas, vitesse, variables, vue et console.
- Ce `pre` porte `data-source="../code/x.c"`. `x.c` est un programme complet, accepté par le moteur, compilé par GCC, avec sa sortie dans `x.attendu`.

### Laboratoire : section `labo`

```js
Socle.Labo.mount($('#labo'), {
  titre: '…', intro: 'phrase', notion: N, simulateur: sim,     // simulateur facultatif : « Modifier ce programme »
  source: 'code/NN-labo.c',                                     // pour la vérification : avant + apres doit être ce fichier
  avant: '#include …\n\nint main(void)\n{\n    …\n',           // programme jusqu'au point d'insertion
  apres: '    return 0;\n}\n',                                  // facultatif : c'est la valeur par défaut
  champs: [{ nom: 'v', titre: 'Valeur', valeur: 5, min: -99, max: 99 }],
  operations: [{ titre: 'Déposer', icone: 'plus', code: 'deposer(&c, {v});' }, { titre: 'Appeler', code: 'r = f({v});', pas: true }],
  pret: 'phrase affichée au départ', etat: function (e) { return [['Solde', String(variable(e, 'c').champs.solde)]]; }
});
```

- `{v}` est remplacé par la valeur du champ `v`, un entier contrôlé.
- `pas: true` laisse l'étudiant avancer lui-même, une étape à la fois.
- **`apres` s'exécute après chaque opération**, car tout le programme est rejoué. Le laboratoire montre l'état d'**avant** `apres` : la structure reste visible même si la fin du programme libère la mémoire. Réserve `apres` à cette fin de programme ; dans `avant` et dans les opérations, n'y détruis rien que l'étudiant n'ait demandé.
- Chaque opération a un effet que l'étudiant voit : le dessin ou `etat` change si la structure change ; sinon une valeur est affichée ou un refus est expliqué. Ce que `pret` annonce (« l'arbre est construit ») est ce que montre la vue au départ.
- Une instruction refusée par le moteur n'est pas gardée.
- Icônes disponibles : `back next check key warn info hint play step pause reset sun moon lock unlock copy flask code flag up down eye plus trash map`.
- Le texte fixe de la section, qui explique chaque opération, est remplacé à l'affichage, mais il reste la version sans JavaScript.

### Exercice ou défi : `Socle.Defi.mount(element, options)`

Monte-le sur le `div.lx-exo` d'un exercice, ou sur la `section.lx-chal` du défi. Dans la section `defi`, la réussite valide le niveau.

| Forme | Options propres | Correction dans la page |
|---|---|---|
| **Question** : réponse saisie dans un champ `name="r"` placé dans `.lx-goal` | `reponse`, `retours: { 'réponse fausse': 'explication' }`, `programme` (rejoué après la bonne réponse) | explication, extrait `data-extrait` |
| **Suite d'appels** : l'étudiant compose des instructions | `avant`, `apres`, `appels: [{ code }]`, `champs`, `max`, `cible: ['état visé']`, `verifier(etape, lignes)` qui renvoie `[]` si c'est juste, sinon les raisons en HTML | les instructions de la solution, une par ligne, en `data-extrait` d'un programme GCC qui les contient |
| **Code à écrire** : éditeur, à partir de `pre data-depart` | `cas: [{ nom, suite, sortie, verifier, aide }]`. `suite` est ajoutée au code de l'étudiant et contient `main`. `sortie` est la sortie attendue | le code complet que l'étudiant doit avoir dans l'éditeur, **`#include` du code de départ compris**, en `data-extrait` d'un programme GCC qui l'appelle sur les mêmes cas. La vérification le rejoue tel quel, suivi de chaque `suite` |

- **Champ de réponse d'une question**, dans l'énoncé : `<p><label>Votre réponse : <input name="r" type="text" autocomplete="off"></label></p>`, ou des boutons radio `name="r"` dont `value` est la réponse. Le socle ajoute un champ texte si la page n'en a pas ; écris-le quand même, avec un libellé qui dit ce qui est attendu (un entier, un nom…).
- Une question sans `programme` n'affiche aucune vue. Une vue qui ne montrerait que « rien n'est déclaré » est cachée par le socle : ne monte pas une notion dessinée pour un programme qui ne l'utilise pas.
- Options communes :
  - `notion` ;
  - `explication`, affichée à la réussite ;
  - `acquis: ['ce que l'étudiant sait faire']`, pour l'écran de réussite du défi ;
  - `variables: true`, pour afficher les variables.
- `verifier` et `retours` **expliquent** l'erreur : ce qui est observé, ce que cela révèle, et où regarder. L'`aide` d'un cas s'affiche pour **toute** erreur qui échoue sur ce cas : décris ce que le cas teste, sans affirmer quelle faute a été commise.
- Prévois **au moins deux cas**, dont un cas limite : un seul cas laisse passer une réponse écrite en dur. Le code de départ doit échouer à au moins un cas.
- **Cas limites** : vide, un seul élément, premier et dernier, plein, absent, doublon. Si la propriété a deux côtés (gauche et droite, minimum et maximum, début et fin), un cas échoue de **chaque** côté.
- **`contreExemples` : obligatoire pour tout défi « code à écrire »**, conseillé pour un exercice. Chaque entrée `{ raison, code }` est une solution **fausse mais plausible**, complète (`#include` compris) et acceptée par le moteur : une borne non transmise, `<` au lieu de `<=`, un cas oublié, un côté traité comme l'autre. `verifier_site.py` signale une erreur si l'une d'elles est acceptée : ajoute alors le cas qui la refuse. Cela montre que le défi refuse ces solutions-là, et ne prouve pas qu'il les refuse toutes.
- Barème du socle : 10 points, moins 1 par indice consulté, moins 4 si la correction est ouverte avant la réussite, 1 au minimum. Les essais faux ne coûtent rien. Le déverrouillage ne dépend que de la réussite.
- L'`explication` de réussite n'affirme rien que le défi ne vérifie pas. Si elle dit que le code utilise une fonction (« part de `hacher(cle)` »), déclare l'exigence `appelle:hacher`.

### Exigences de méthode d'un défi « code à écrire »

Les `cas` jugent le **résultat**. Quand l'énoncé impose aussi une **méthode** (écrire une fonction récursive, terminale, sans boucle…), déclare-la :

```js
Socle.Defi.mount($('#defi'), { notion: N, cas: [...], fonction: 'somme_acc', exigences: ['recursive', 'terminale'],
  contreExemples: [{ raison: 'récursive mais non terminale', code: '#include <stdio.h>\n\nint somme_acc(int n, int acc)\n{\n    if (n == 0) {\n        return acc;\n    }\n    return n + somme_acc(n - 1, acc);\n}\n' }] });
```

| Exigence | Contrôle sur la fonction `fonction` et celles qu'elle appelle |
|---|---|
| `recursive` | `fonction` s'appelle elle-même |
| `terminale` | chaque appel de `fonction` à elle-même est terminal : l'expression entière d'un `return`, ou la dernière instruction d'une fonction `void` (éventuellement suivie de `return;`) |
| `sans-boucle` | ni `while` ni `for` |
| `sans-allocation` | aucun `malloc` |
| `appelle:<nom>` | `<nom>` est utilisée |
| `n-appelle-pas:<nom>` | `<nom>` n'est pas utilisée |

- Les exigences sont contrôlées **après** les cas : une solution fausse est d'abord jugée sur ses résultats. Un refus donne la ligne et la raison.
- `fonction` est la fonction qui porte la méthode. Pour un accumulateur, c'est la fonction auxiliaire récursive, pas celle qui l'appelle.
- Avec `exigences`, **un contre-exemple au moins réussit tous les cas** mais viole une exigence ; les autres peuvent être des solutions fausses. `verifier_site.py` signale une erreur si l'un d'eux est accepté, si aucun ne teste la méthode, ou si la correction affichée viole une exigence.
- Une contrainte de méthode écrite dans l'énoncé sans `exigences` donne un avertissement. Si elle ne peut pas être vérifiée, l'énoncé le dit : « (non vérifié par la simulation) ».

**Limites de l'analyse.** Le contrôle lit la **forme** du code, sur l'arbre que construit le moteur ; il ne prouve ni que le code est juste, ni qu'il termine. N'écris jamais qu'il le prouve.
- Seuls les appels **directs** de `fonction` à elle-même comptent : une récursion croisée (`f` appelle `aux`, qui appelle `f`) n'est pas reconnue comme récursive. Ne pose pas `recursive` ou `terminale` sur une telle solution.
- Le contrôle ne porte que sur ce que le moteur accepte : un code refusé par le moteur l'est avant tout contrôle de méthode.
- Il ne juge pas l'efficacité (nombre d'appels, complexité) : les `cas` et `reglages` (étapes, profondeur) en donnent seulement une borne.

## 3. Cohérence à garantir

`verifier_site.py` en contrôle l'essentiel dans un navigateur. Il ne remplace pas ta relecture.

- Le programme du simulateur donne, simulé, la même sortie que GCC (`x.attendu`).
- `avant + apres` d'un laboratoire est identique à `source`, et sa sortie simulée est celle de GCC.
- Chaque opération de laboratoire est acceptée par le moteur depuis l'état de départ.
- La correction d'un défi ou d'un exercice réussit dans le simulateur. Le code de départ échoue. L'état de départ d'une suite d'appels ne réussit pas déjà.
- Les sorties des `cas` figurent dans la sortie GCC du programme de test de la correction.
- La correction respecte les `exigences`, et chaque contre-exemple est refusé.
- Dans la page elle-même, chaque opération de laboratoire a un effet visible, chaque activité refuse une réponse fausse et accepte la correction saisie avec ses champs et ses boutons, et la carte mène du premier niveau au dernier.
- La vue montre bien ce que dit le texte : vérifie-le en relisant la configuration de la vue et le texte du cours, avec les mêmes noms (pas de capture d'écran).
