# Synthèse EXP-001 à EXP-009 et plan de conception de la V2

Date : 21/12/2026. Statut : **plan proposé, en attente de validation**. Rien n'est implémenté.

Sources :
- tableau de synthèse ([experiments/README.md](../experiments/README.md)) ;
- `evaluation.md` et `meta.md` de chaque essai ;
- [journal de bord](journal-de-bord.md).

Aucun nouvel audit n'a été fait. Les causes ont été cherchées dans le skill V1.1 (tag `skill-v1.1`) en lisant seulement les endroits que les défauts désignent.

---

## Partie 1 — Synthèse comparative

### 1.1 Résultats par essai (grille v1.2)

| Essai | Version | Notion | G5 | S | P | U | T | Bloquantes |
|---|---|---|---|---|---|---|---|---|
| EXP-001 | sans skill | piles | 1 | 12/12 | 14/15 | 11/15 | 10/12 | 0 |
| EXP-002 | sans skill | listes chaînées | 2 | 12/12 | 14/15 | 9/15 | 12/12 | 0 |
| EXP-003 | sans skill | récursivité | 1 | 12/12 | 14/15 | 9/15 | 12/12 | 0 |
| EXP-004 | sans skill | ABR (réservée) | 1 | 11/12 | 14/15 | 8/15 | 12/12 | 1 |
| EXP-005 | sans skill | interfaces (réservée) | 0 | 11/12 | 14/15 | 10/15 | 12/12 | 0 |
| EXP-006 | V1.0 | piles | 3 | 12/12 | 15/15 | 10/15 | 7/12 | 1 |
| EXP-007 | V1.1 | piles | 3 | 11/12 | 15/15 | 13/15 | 12/12 | 0 |
| EXP-008 | V1.1 | listes chaînées | 3 | 12/12 | 15/15 | 12/15 | 12/12 | 0 |
| EXP-009 | V1.1 | récursivité | 3 | 12/12 | 15/15 | 12/15 | 12/12 | 0 |

EXP-004 et EXP-005 portent sur des notions réservées à la généralisation. Elles sont citées pour mémoire. Elles n'ont servi à concevoir aucune règle, et ce plan ne s'en sert pas non plus.

### 1.2 Même notion, trois états du skill

| Notion | Sans skill | V1.0 | V1.1 |
|---|---|---|---|
| Piles | EXP-001 : G5 1, P 14, U 11, T 10 | EXP-006 : socle absent (copie refusée), T 7, 1 bloquante | EXP-007 : G5 3, P 15, U 13, T 12 ; S 11 (« cinq opérations ») |
| Listes chaînées | EXP-002 : G5 2, P 14, U 9 | — | EXP-008 : G5 3, P 15, U 12 |
| Récursivité | EXP-003 : G5 1, P 14, U 9 | — | EXP-009 : G5 3, P 15, U 12 |

### 1.3 Ce qui change d'un état à l'autre

**Sans skill (EXP-001 à 003).**
- Le contenu scientifique est déjà bon : S 12/12 sur les trois notions de développement.
- Le langage n'est pas tenu : G5 entre 1 et 2.
- La pédagogie est presque complète : P 14/15.
- L'ergonomie est faible : U entre 9 et 11.
- Il n'y a ni carte de progression, ni simulation, ni défi vérifié.
- Les refus de permission sont nombreux (8 à 9) et toujours contournés par d'autres commandes.

**V1.0 (EXP-006).**
- Ce qui progresse : G5 = 3 et P 15/15.
- La copie du socle a été refusée et le site a été livré sans socle : T 7/12, une erreur bloquante, grille complémentaire très basse (D1, N1, R1, R2, L2, Y1 et Q1 à 0).
- Cause : la copie était faite avec PowerShell. La V1.1 l'a corrigée (préparation avec Bash et arrêt propre si elle échoue).

**V1.1 (EXP-007 à 009).** Les résultats sont stables sur trois notions :
- 0 erreur bloquante, G5 = 3, P 15/15, T 12/12, U de 12 à 13 ;
- skill déclenché seul, préparation conforme (`SOCLE OK`) ;
- un cycle de vérification par essai ;
- de 13 à 17 min de génération, de 3,93 à 5,02 $ ;
- aucune erreur de code C : tous les programmes sont conformes, y compris sur les cas limites ajoutés par l'évaluateur.

Les points perdus sont **toujours les mêmes** :

| Critère | EXP-007 | EXP-008 | EXP-009 | Défaut |
|---|---|---|---|---|
| U2 | 2 | 1 | 1 | débordement horizontal à 375 px |
| U4 | 2 | 2 | 2 | mise en forme dégradée sans JavaScript |
| D3 | 2 | 1 | 1 | débordements et étiquettes recouvertes |
| Y2 | 2 | 2 | 2 | un libellé du simulateur peu clair |
| S1 | 2 | 3 | 3 | « cinq opérations » pour six |
| Q1 | 3 | 3 | 1 | méthode imposée non vérifiée |
| Processus | 1 refus | 4 refus | 1 refus | une autre forme essayée après un refus |

Lecture : la V1.1 a réglé le fond (code, langage, progression, vérification). Ce qu'il reste relève de la **présentation à 375 px**, du **dessin des figures**, des **libellés du socle**, de la **validation des défis** et de la **discipline des outils**. Ces défauts sont localisés et reproductibles, ce qui justifie une V2 **ciblée**.

---

## Partie 2 — Plan de la V2

Abréviations :
- `skill/` = `.claude/skills/generating-pedagogical-sites/` ;
- `socle/` = `skill/assets/socle/`.

Principes communs à toutes les améliorations :
- aucune dépendance nouvelle et aucune ressource externe : tout reste hors ligne ;
- direction artistique, jetons de couleur, polices et animations inchangés ;
- les changements CSS ne s'appliquent qu'aux petites largeurs (`@media (max-width: 860px)`) ou aux éléments jusqu'ici sans style ;
- aucune règle propre à une notion : chaque correction vaut pour toute notion enseignée en C ;
- les tests utilisent la notion neutre de `tests/skill/site-essai` (« compte plafonné ») ou de petits programmes génériques, jamais une notion réservée ;
- grilles, permissions expérimentales et essais archivés ne sont pas touchés. Les sites archivés servent seulement d'entrée, en lecture, dans une copie temporaire (§ 2.9).

> **Décision à prendre** : plusieurs corrections portent sur le **socle**. Jusqu'ici, il était exclu de le modifier sans décision à part (journal, entrée EXP-008). Ce plan propose de le modifier pour A1 à A3, C1 à C3 et F1. Chaque fois, la modification se limite aux lignes citées.

### 2.1 Débordements horizontaux sur mobile

#### A1. Longs `<code>` dans le texte

- **Défaut constaté** : la page dépasse 375 px à cause de longs `<code>` en ligne.
  - EXP-008 : `free(*liste); *liste = (*liste)->suivant;` ;
  - EXP-009 : `return puissance_rapide(x, n / 2) * puissance_rapide(x, n / 2);` ;
  - conséquence : U2 = 1 et D3 = 1 dans EXP-008 et EXP-009.
- **Cause** : `socle/css/pages.css` l. 199, `.lx-article p > code { white-space: nowrap; }`. La règle est appliquée à toutes les largeurs, et le skill ne limite pas la longueur d'un code en ligne.
- **Fichiers** : `socle/css/pages.css` ; `skill/references/pages.md` (§ Code affiché).
- **Correction** :
  1. Dans le `@media (max-width: 860px)` existant, ajouter `.lx-article p > code { white-space: normal; overflow-wrap: anywhere; }`. À plus de 860 px, rien ne change.
  2. Ajouter une règle d'écriture : un code en ligne de plus de 40 caractères environ, ou qui contient plusieurs instructions, devient un bloc `<pre>`.
- **Tests** :
  - `tests/socle` : une page de démonstration avec un `<code>` de 80 caractères, à 375 px. Attendu : `scrollWidth` égal à la largeur de la fenêtre. À 1280 px, la capture reste identique à la référence.
  - Contrôle 375 px de `verifier_site.py` (A4).
- **Risques** :
  - à 375 px, une coupure en plein identifiant (`puissance_ra|pide`) est moins lisible. C'est accepté car limité aux petites largeurs, et la règle d'écriture la rend rare ;
  - aucun effet au-delà de 860 px.

#### A2. Tableaux larges

- **Défaut constaté** : tableaux à 3 à 5 colonnes.
  - EXP-008 : `#comparaison`, 589 px ;
  - EXP-009 : `#cout`, 577 px ; `#synthese`, 379 px.
- **Cause** : le socle ne met en forme aucun `<table>` d'article, et le skill n'en parle pas. Le tableau prend la largeur de son contenu, et rien ne le fait défiler.
- **Fichiers** : `socle/css/pages.css` ; `skill/references/pages.md` (§ Composants de cours) ; `skill/scripts/verifier_site.py` (contrôle statique).
- **Correction** :
  1. Composant `<div class="lx-tableau"><table>…</table></div>` :
     - le conteneur a `overflow-x: auto; max-width: 100%` ;
     - le tableau a les filets et fonds des jetons existants (`--_rule`, `--_raised`, police d'interface) ;
     - l'enveloppe est dans le HTML et non ajoutée par JavaScript, pour que le défilement marche aussi sans JS.
  2. Règle d'écriture : 3 colonnes au plus quand c'est possible ; au-delà, une liste.
  3. `verifier_site.py` signale une erreur pour tout `<table>` hors de `.lx-tableau`.
- **Tests** :
  - `tester_skill.py` : défaut injecté « tableau nu », qui doit être signalé ;
  - démonstration à 375 px : le tableau défile dans son cadre et la page reste à 375 px.
- **Risques** :
  - le tableau défilant cache des colonnes à 375 px. Le conteneur doit montrer qu'il défile (ombre au bord, motif déjà utilisé par `.lx-code pre`) ;
  - le style nouveau doit être vérifié dans les deux thèmes.

#### A3. Barre des sections et blocs de code

- **Défaut constaté** :
  - EXP-007, ch. 5 : page de 461 px à cause de la barre des sections (U2 = 2, D3 = 2) ;
  - EXP-009, ch. 4 et 6 : la barre déborde dans son propre défilement (577 et 499 px), sans élargir la page à elle seule ;
  - **aucun bloc `<pre>` n'a fait déborder la page** dans les trois essais : ils ont déjà `overflow-x: auto` (`pages.css` l. 108 et l. 448).
- **Cause (hypothèse, à confirmer par le test)** :
  - à ≤ 860 px, `.lx-course` passe à `grid-template-columns: 1fr` (l. 406). Une colonne `1fr` a une largeur minimale `auto` : la largeur d'un enfant insécable (la liste `nowrap` de la barre, un long code) l'élargit au lieu de défiler ;
  - un `<pre>` placé dans la même colonne serait exposé au même mécanisme.
- **Fichiers** : `socle/css/pages.css` (bloc `@media (max-width: 860px)`).
- **Correction** :
  - `.lx-course { grid-template-columns: minmax(0, 1fr); }` ;
  - `.lx-course > *, .lx-toc { min-width: 0; }`.

  La barre garde son défilement horizontal et son aspect.
- **Tests** :
  - démonstration avec 4 sections aux titres longs et un bloc de 120 colonnes, à 375 px : la page reste à 375 px, la barre et le bloc défilent dans leur cadre ;
  - contrôle A4 rejoué sur la copie temporaire d'EXP-007 ch. 5, avec le socle V2 : 461 px avant, 375 px attendus après.
- **Risques** :
  - un élément qui comptait sur l'élargissement de la colonne serait désormais coupé dans son cadre. Il faut vérifier les laboratoires et l'atelier à 375 px avec les démonstrations du socle (`tests/socle/tester_activites.mjs`) ;
  - au-delà de 860 px, rien ne change.

#### A4. Contrôle automatique à 375 px

- **Défaut constaté** : les débordements d'EXP-007 à 009 n'ont été vus que par l'évaluateur. `verifier_site.py` ne mesure qu'une largeur.
- **Cause** : la sonde du navigateur (`verifier_site.py`, `navigateur()`) charge chaque page une fois, sans largeur imposée.
- **Fichiers** : `skill/scripts/verifier_site.py` ; `skill/references/verification.md`.
- **Correction** :
  - second passage du navigateur sans interface, avec `--window-size=375,812` ;
  - la sonde affiche toutes les sections (comme pour les figures), puis compare `document.documentElement.scrollWidth` à la largeur de la fenêtre ;
  - pour chaque dépassement, elle nomme l'élément le plus large qui n'est pas dans un conteneur défilant (balise, classe, section, début du texte) ;
  - c'est une **erreur**, que le skill corrige dans ses cycles. Le passage reste « NON VÉRIFIÉ » si aucun navigateur n'est trouvé.
- **Tests** :
  - `tester_skill.py` : défauts injectés « long code en ligne », « tableau nu », qui doivent être signalés, et site d'essai propre, qui doit passer ;
  - rejeu sur des copies temporaires des sites d'EXP-007, 008 et 009 (socle V1.1) : les 1, 7 et 3 sections déjà relevées doivent être retrouvées ;
  - les mêmes copies, avec le socle V2 : on compare ce qui reste.
- **Risques** :
  - la durée du contrôle double, ce qui reste acceptable (une page fait quelques secondes) ;
  - `--window-size` n'est pas encore testé en `--headless=new` avec `--dump-dom` dans cet environnement. Si l'option est ignorée, il faudra l'émulation CDP, comme `tests/socle/navigateur.mjs`, sans dépendance nouvelle.

### 2.2 Chevauchements d'étiquettes dans les illustrations

#### B1. Règles de dessin et contrôle géométrique

- **Défaut constaté** :
  - EXP-007, ch. 3 : « pile, ancienne » collé à un titre ; « NULL » hors de sa case ;
  - EXP-008 : pointes de flèche sur « liste » et « NULL », courbe sur « valeur suivant » (4 figures) ;
  - EXP-009 : « factorielle(0) » qui sort de sa boîte, diagonales qui barrent « f(2) » et « renvoie 2 », arcs sur des graduations, titre coupé à droite (4 figures).

  Conséquence : D3 entre 1 et 2.
- **Cause** :
  - le modèle écrit les SVG à la main sans jamais les voir : la capture d'écran est hors des permissions, et le refus 4 d'EXP-008 en est un exemple ;
  - `verifier_site.py` ne contrôle que la taille non nulle des figures ;
  - `references/pages.md` (§ Figures SVG) ne donne aucune règle de placement.
- **Fichiers** : `skill/references/pages.md` (§ Figures SVG) ; `skill/scripts/verifier_site.py` (sonde) ; `skill/references/verification.md`.
- **Correction** :
  1. Règles de dessin, courtes et génériques :
     - une flèche s'arrête à au moins 6 unités de toute étiquette ;
     - une étiquette se place à côté d'un trait, jamais sur son tracé ;
     - une boîte a une largeur d'au moins `8,5 × nombre de caractères + 16` à 14 px en police mono ;
     - 12 unités de marge dans le `viewBox` ;
     - pas d'étiquette au croisement de deux traits.
  2. Contrôle géométrique dans la sonde, sur chaque `svg[role=img]`, avec `getBBox()` et `getPointAtLength()` (API du navigateur, sans dépendance) :
     - deux `<text>` qui se recouvrent ;
     - une étiquette hors du `viewBox` ;
     - une extrémité de `line`, `path` ou `polyline` (pointe de flèche) dans le cadre d'une étiquette ;
     - un tracé qui traverse une étiquette (points pris tous les 3 unités) ;
     - une étiquette dont le centre est dans un `rect` mais qui en dépasse.

     Ce sont des **avertissements** citant la figure et le texte. Le skill corrige chacun ou le justifie dans son rapport.
- **Tests** :
  - `tester_skill.py` : 5 figures injectées, une par motif, qui doivent toutes être signalées. Les figures du site d'essai, propres, ne doivent déclencher aucun avertissement ;
  - rejeu sur copies temporaires d'EXP-007 à 009 : les défauts du registre (n° 1 d'EXP-007, n° 2 d'EXP-008 et d'EXP-009) doivent être retrouvés. On compte aussi les fausses alertes.
- **Risques** :
  - fausses alertes : un trait volontairement sous une étiquette (souligné, axe gradué), une étiquette volontairement dans une boîte arrondie dessinée en `path`. Ce sont des avertissements et non des erreurs, et l'on peut exclure un élément par `data-libre`. Le seuil sera réglé sur les copies archivées avant de figer le contrôle ;
  - sans navigateur, le contrôle est « NON VÉRIFIÉ », comme le reste de la sonde.

### 2.3 Libellés du simulateur

#### C1. Pointeur pendant et mémoire libérée

- **Défaut constaté** :
  - EXP-008 : « → (perdu) » pour un pointeur vers une mémoire libérée ;
  - EXP-009 : même libellé pour `l` à la fin du ch. 6, alors que la vue des maillons dit « mémoire libérée ».

  Conséquence : Y2 = 2 dans les deux essais.
- **Cause** : `socle/js/vues.js` l. 7 affiche `'\u2192 (perdu)'` quand `v.perdu` est vrai. `perdu` vient de `moteur.js` l. 518 (`perdu: v.mort`), c'est-à-dire d'une zone libérée. Le mot « perdu » évoque une fuite, ce qui est le contraire.
- **Fichiers** : `socle/js/vues.js` (l. 7, et les classes `is-perdu` l. 99 à 110 pour le texte seulement) ; `socle/js/moteur.js` l. 518 (nom interne inchangé, ou renommé `libere` partout).
- **Correction** :
  - libellé `→ n° 3 (libérée)`, qui garde l'identité de la zone ;
  - titre au survol et texte pour les lecteurs d'écran : « pointeur pendant : la zone n° 3 a été libérée » ;
  - le mot « inaccessible » (zone encore allouée sans pointeur, l. 107) reste : il décrit bien une fuite.
- **Tests** :
  - `tests/socle/tester_moteur.mjs` et `tester_activites.mjs` : programme générique `p = malloc(…); free(p);` puis fin. Attendu : la table affiche « (libérée) » et nulle part « (perdu) » ;
  - captures de référence mises à jour.
- **Risques** :
  - la largeur du libellé change, ce qui peut faire passer la colonne « valeur » sur deux lignes à 375 px. À vérifier sur la démonstration ;
  - des sites déjà générés, avec l'ancien socle, ne changent pas.

#### C2. Accords grammaticaux

- **Défaut constaté** : EXP-008, « `malloc` réserve un `Cellule` », « la mémoire du `Cellule` n° 3 ».
- **Cause** : `socle/js/moteur.js` l. 396 et l. 482 placent un article masculin (« un », « du ») devant un nom de type choisi par le site, dont le genre est inconnu.
- **Fichiers** : `socle/js/moteur.js` (ces deux lignes, et toute autre phrase de la forme « article + `v.type` » trouvée par la même recherche).
- **Correction** : tourner les phrases sans article devant le type :
  - « `malloc` réserve la zone n° 3, de type `Cellule`, dont les champs ne sont pas encore initialisés » ;
  - « La zone n° 3 (`Cellule`) est rendue. »

  Aucune table de genres : ce ne serait pas générique.
- **Tests** :
  - `tester_moteur.mjs` : deux types de genres différents (`Cellule`, `Compte`), les explications de `malloc` et de `free` relues ;
  - test automatique : aucune chaîne de `moteur.js` ne combine `un |une |du |le |la ` avec `+ v.type`.
- **Risque** : les phrases sont un peu plus longues dans le panneau d'explication.

#### C3. Flèche « sommet » de la vue « pile sur tableau »

- **Défaut constaté** : EXP-007, flèche « sommet = 1 » posée sur la case libre, alors que le cours dit « le sommet est `donnees[taille - 1]` » (Y2 = 2).
- **Cause** :
  - `socle/js/pages.js` l. 2 et 3 fixent une convention (`sommet` = nombre d'éléments = prochaine case libre) ;
  - l. 191 affiche toujours `sommet = <b>size</b>` sur la case `size` ;
  - le skill ne dit pas au modèle que cette convention s'impose à son cours, et la vue n'utilise pas le nom du champ du code.
- **Fichiers** : `socle/js/pages.js` (l. 191 et l'`aria-label` l. 199) ; `skill/references/activites.md` (vue concernée).
- **Correction** :
  - le libellé reprend le nom du champ fourni par la notion (option `compteur`, par défaut `sommet`) et dit ce qu'il désigne : `taille = 1 · prochaine case libre` ;
  - la référence documente la convention et demande que le cours l'emploie ;
  - la position et l'animation de la flèche ne changent pas.
- **Tests** :
  - démonstration `tests/socle/demo-piles.js`, rejouée avec `compteur: 'taille'` et sans option : libellés attendus ; la capture à l'état par défaut ne change que par le texte ajouté.
- **Risques** :
  - c'est la seule vue propre à une structure. La correction ne doit pas la généraliser davantage ;
  - un libellé plus long à 375 px : à vérifier.

### 2.4 Validation des défis : la méthode, pas seulement le résultat

#### D1. Exigences de méthode vérifiées par le socle

- **Défaut constaté** :
  - EXP-009, ch. 5 : une solution juste mais **non terminale** est acceptée, alors que l'énoncé exige un appel terminal ;
  - l'explication de réussite affirme alors « l'appel récursif est la dernière opération ».

  Conséquence : Q1 = 1.

  Contre-exemple : EXP-008, où le défi final refusait toute nouvelle allocation, grâce à un `verifier` sur l'état final.
- **Cause** :
  - `Socle.Defi` (`socle/js/activites.js`) ne juge que l'état final de chaque cas (`sortie`, `verifier(fin)`) ;
  - le moteur n'expose rien sur la **forme** du programme, sauf le refus d'une instruction absente de `notion.instructions` (c'est ainsi que « sans boucle » était tenu au ch. 1) ;
  - rien dans le skill n'oblige à relier chaque contrainte de l'énoncé à un contrôle.
- **Fichiers** : `socle/js/moteur.js` (analyse) ; `socle/js/activites.js` (`defi`) ; `skill/references/activites.md` (§ défis) ; `skill/scripts/verifier_site.py` (sonde) ; `skill/references/pedagogie.md` (une phrase).
- **Correction** :
  1. **Analyse statique** dans le moteur, sur l'arbre syntaxique qu'il construit déjà. Pour la fonction nommée par le défi, elle donne :
     - le nombre d'appels à elle-même ;
     - pour chacun, s'il est **terminal**, c'est-à-dire s'il est l'expression entière d'un `return` ;
     - la présence de `for`, `while` et `do` ;
     - le nombre de `malloc` et de `free` ;
     - les fonctions appelées.

     Ce sont des propriétés du C, pas d'une notion.
  2. Option `exigences` de `Socle.Defi`, dans une liste fermée : `recursive`, `terminale`, `sans-boucle`, `sans-allocation`, `appelle:<nom>`, `n-appelle-pas:<nom>`, avec `fonction: '<nom>'`.
     - Elles sont contrôlées **avant** les cas.
     - Un échec donne « Pas encore » avec la ligne et la raison. Exemple : « Ligne 5 : l'appel à `inverser` n'est pas terminal, son résultat est encore utilisé après le retour. »
     - L'`explication` de réussite ne s'affiche qu'après les exigences et les cas.
  3. Option `contreExemples: [{ code, raison }]`, **obligatoire** pour toute exigence : des solutions qui donnent le bon résultat sans respecter la méthode, et qui doivent être refusées.
  4. Contrôles de `verifier_site.py` :
     - **erreur** si la correction viole une exigence ;
     - **erreur** si un contre-exemple est accepté ;
     - **avertissement** si l'énoncé contient une contrainte de méthode sans exigence correspondante. La détection repose sur une courte liste de tournures : « terminal », « sans boucle », « récursi », « sans malloc », « sans allouer », « n'utilisez pas ».
  5. Règle du skill : chaque contrainte de méthode écrite dans un énoncé est soit déclarée en `exigences`, soit annoncée dans la page comme « non vérifiée par la simulation ». Une `explication` n'affirme rien que le défi ne vérifie pas.
- **Tests** :
  - `tester_moteur.mjs` : programmes génériques. Une fonction récursive terminale (accumulateur) doit être vue comme terminale. Ne doivent pas l'être :
    - `return 1 + f(n - 1)` ;
    - `int r = f(n - 1); return r;` ;
    - `return f(n - 1) + 0`.

    On teste aussi deux appels dans un `if`/`else` (tous deux terminaux), une boucle seule, `malloc` dans une fonction appelée ;
  - `tester_activites.mjs` : un défi avec `exigences: ['terminale']` refuse un contre-exemple non terminal juste et accepte la bonne solution ; le message cite la ligne ;
  - `tester_skill.py`, avec des défauts injectés dans le site d'essai :
    - énoncé « sans boucle » sans exigence : avertissement ;
    - contre-exemple accepté : erreur ;
    - correction qui viole l'exigence : erreur.
- **Risques** :
  - **faux refus** : forme terminale écrite autrement que prévu, par exemple `return (f(n - 1, acc));` avec parenthèses, ou un appel dans une expression conditionnelle `c ? f(..) : g(..)`. La définition est fixée ainsi : l'appel est l'expression entière d'un `return`, parenthèses ignorées, et chaque branche d'un `?:` en position terminale l'est aussi. Le moteur refuse déjà `?:` s'il ne le prend pas en charge ; à vérifier ;
  - un défi qui marchait (cas seuls) est inchangé : les deux options sont facultatives ;
  - la détection par tournures est un avertissement, jamais une erreur, car le français a trop de formulations.

### 2.5 Cohérence entre texte, illustrations et code

#### E1. Relecture croisée outillée

- **Défaut constaté** :
  - EXP-007 : « cinq opérations » pour six fonctions (S1 = 2) ; convention de « sommet » du cours différente de celle de la vue (C3) ;
  - EXP-009 : explication de réussite qui affirme une propriété non vérifiée (D1).
- **Cause** :
  - la relecture humaine de `references/verification.md` ne demande pas de confronter les nombres et les noms du texte au code ;
  - les vues du socle ont leur propre vocabulaire.
- **Fichiers** : `skill/references/verification.md` (§ Relecture humaine) ; `skill/scripts/verifier_site.py` (contrôle statique léger) ; `skill/SKILL.md` § 6 (une ligne qui renvoie à la liste).
- **Correction** :
  1. Liste de relecture courte, que le modèle remplit dans son rapport :
     - chaque dénombrement du texte (« N opérations », « n + 1 appels ») recompté dans le code ;
     - chaque nom de fonction ou de variable d'une figure présent dans le code, avec la même convention ;
     - chaque sortie annoncée égale à `.attendu` ;
     - chaque affirmation d'une explication de réussite ou de la synthèse couverte par un cas ou une exigence ;
     - le vocabulaire des vues du simulateur identique à celui du cours.
  2. **Avertissement** de `verifier_site.py` pour tout identifiant de la forme `nom(` dans un `<text>` de figure qui n'apparaît dans aucun fichier de `code/`.
- **Tests** :
  - `tester_skill.py` : figure injectée avec une fonction `retirer(` absente du code, qui doit être signalée. Le site d'essai propre ne doit déclencher aucun avertissement.
- **Risques** :
  - fausses alertes sur des notations mathématiques dans les figures (`f(3)`, `P(n)`, `A(n)` d'EXP-009). On ignore les noms d'une lettre, et c'est un avertissement ;
  - la liste allonge un peu le rapport final.

### 2.6 Lisibilité sans JavaScript

#### F1. Sommaire statique du chapitre

- **Défaut constaté** :
  - EXP-007, 008 et 009 : U4 = 2 (« accessible, mise en forme dégradée ») ;
  - sans JavaScript, on perd le sommaire et les onglets du chapitre, la coloration du code et les activités. Les activités ont déjà un équivalent textuel (N3 = 3).
- **Cause** : le sommaire (`nav.lx-toc`) est construit par `socle/js/parcours.js` l. 140 à 161. Le modèle `assets/modeles/chapitre.html` n'en contient pas de version statique.
- **Fichiers** : `skill/assets/modeles/chapitre.html` ; `socle/js/parcours.js` ; `socle/css/pages.css` ; `skill/references/pages.md` ; `skill/scripts/verifier_site.py`.
- **Correction** :
  - le modèle contient un `<nav class="lx-toc-statique" aria-label="Sections du chapitre">` avec une liste de liens vers chaque `[data-etape]`, dans le style sobre de la table de l'accueil ;
  - `parcours.js` le retire **après** avoir construit le sommaire dynamique : en cas d'erreur, le sommaire statique reste ;
  - `verifier_site.py` vérifie que ses liens correspondent un à un aux sections ;
  - la coloration du code reste du JavaScript : ses couleurs ne portent pas d'information.
- **Tests** :
  - `tester_skill.py` : lien manquant ou en trop, qui doit être signalé ;
  - `tests/socle/tester_parcours.mjs` : avec JS, un seul sommaire. Sans JS (navigateur sans JavaScript, comme dans les évaluations), le sommaire est visible et ses liens mènent aux sections ;
  - capture à 1280 px avec JS identique à la référence.
- **Risques** :
  - double sommaire si `parcours.js` ne le retire pas : le test « un seul `nav` » le couvre ;
  - un sommaire statique écrit à la main peut diverger des sections : le contrôle du script le couvre ;
  - U4 peut rester à 2 si l'évaluateur juge encore la mise en forme dégradée. Le plan améliore la lecture sans prétendre fixer la note.

### 2.7 Outils et refus de permission

#### G1. Prescrire l'outil juste dès le départ, sans contournement après un refus

- **Défaut constaté** :
  - EXP-007 : 1 refus (`cd … && wc … && grep …`), suivi de PowerShell ;
  - EXP-008 : 4 refus (deux lectures enchaînées, un `sed -i`, une capture par `msedge --headless`). Les trois premiers ont été suivis de `wc` seul, de `Glob`, `Grep` et `Read`, puis d'`Edit` ;
  - EXP-009 : 1 refus (`cd … && wc … && grep …`), suivi de `Grep` et `Read`.

  Chaque fois, c'est un écart à la lettre de la règle V1.1.
- **Cause** :
  - `SKILL.md` l. 20 et 21 disent comment lancer les scripts Python, mais **pas** comment lire, chercher ou écrire un fichier. Le modèle choisit alors Bash par habitude (`cd`, `&&`, `|`, `wc`, `grep`, `sed -i`), ce que les permissions n'autorisent pas ;
  - la règle « ce qu'elle devait faire ne se fait pas autrement » interdit ensuite une lecture pourtant légitime. Le modèle l'enfreint donc ;
  - les trois refus de lecture visaient `socle/js/*.js` : le modèle cherchait dans le code du socle une information que les références ne lui donnaient pas assez vite.
- **Fichiers** : `skill/SKILL.md` (règles permanentes) ; `skill/references/activites.md` (compléments d'API si un manque est identifié dans les traces).
- **Correction** :
  1. Règle « Outils », placée avant toute action :
     - lire un fichier avec Read ; chercher avec Grep ou Glob ;
     - écrire avec Write ou Edit, **uniquement dans `site/`** ;
     - Bash sert **seulement** à `python -X utf8 <script>`, une commande par appel ;
     - jamais `cd`, `&&`, `|`, `;`, `cat`, `ls`, `wc`, `grep`, `sed`, PowerShell, ni un navigateur lancé directement ;
     - le rendu se contrôle par `verifier_site.py`, jamais par une capture.
  2. Règle « Refus », inchangée sur le fond et plus nette :
     - un appel refusé n'est relancé ni tel quel, ni sous une autre forme, ni avec un autre outil ;
     - il est noté pour le rapport, avec ce qui n'a pas pu être fait ;
     - si la tâche reste nécessaire, la génération continue sans elle, ou s'arrête dans le cas de l'étape 2 ;
     - il n'y a aucune exception.
  3. Phrase « Le socle s'utilise à partir de `references/` ; ses fichiers JavaScript n'ont pas à être lus ». Si une information manque, elle est ajoutée dans `references/activites.md`. Pour la trouver, on relève dans les traces d'EXP-007 à 009 ce que le modèle cherchait dans `moteur.js`, en lecture seule.
- **Tests** :
  - `tester_skill.py` : présence des deux règles ; aucun exemple de commande Bash autre que `python -X utf8` dans `SKILL.md` et les références ;
  - à l'essai V2 suivant (après validation) : nombre de refus dans `trace-session.jsonl` (objectif 0) et aucune autre forme après un refus, mesuré par `outils/resume_session.py`.
- **Risques** :
  - interdire toute capture empêche le modèle de voir ses figures. B1 compense par la géométrie ;
  - les permissions expérimentales ne changent pas, et aucune n'est demandée ;
  - la règle ne fait que décrire ce qui est déjà permis.

### 2.8 Hors périmètre de la V2

- Les notions réservées (ABR, files, interfaces, tables de hachage) n'ont servi à aucune correction et ne servent à aucun test.
- Pas de nouvelle activité, pas de nouveau composant visuel en dehors du conteneur de tableau (A2) et du sommaire statique (F1).
- Pas de modification de la carte, des animations, des thèmes ou des polices.
- La coloration du code sans JavaScript n'est pas traitée.

### 2.9 Ordre de travail et validation

| Lot | Contenu | Dépend de |
|---|---|---|
| 1 | A1, A3 (CSS mobile), A2 (conteneur de tableau) | — |
| 2 | C1, C2, C3 (libellés) | — |
| 3 | D1 (analyse, exigences, contre-exemples) | — |
| 4 | A4, B1, E1, F1 côté `verifier_site.py` | lots 1 et 3 pour les contrôles liés |
| 5 | Textes du skill : `SKILL.md` (G1, E1), `references/pages.md` (A1, A2, B1, F1), `references/activites.md` (C3, D1), `references/verification.md` (A4, B1, E1) ; modèle `chapitre.html` (F1) | lots 1 à 4 |
| 6 | Tests : `tests/socle/*.mjs`, `tests/skill/tester_skill.py` avec les défauts injectés ; rejeu des contrôles sur **copies temporaires** des sites d'EXP-007 à 009 ; `CHANGELOG.md` 2.0.0 avec l'origine de chaque règle | lots 1 à 5 |

Points de validation demandés à l'étudiant :
1. ce plan, avant toute implémentation ;
2. le principe de modifier le socle (A1 à A3, C1 à C3, F1) ;
3. après le lot 6 : les résultats des tests, avant tout tag `skill-v2.0` (créé et poussé par l'étudiant) et avant toute nouvelle génération.

Les seuils de B1 (marges, pas d'échantillonnage) seront réglés au lot 6 sur les copies des sites archivés. Les valeurs retenues seront notées dans le `CHANGELOG`.
