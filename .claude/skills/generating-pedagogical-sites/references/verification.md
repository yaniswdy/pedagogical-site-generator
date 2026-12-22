# Vérification : conventions, contrôles, relecture, rapport

## Conventions du dossier `code/`

| Fichier | Rôle |
|---|---|
| `<notion>.h`, `<notion>.c` | version C réelle des types et opérations, **sans `main`** : une bibliothèque liée à chaque programme |
| `x.c` avec `main` | un programme complet, compilé avec la bibliothèque puis exécuté |
| `x.attendu` | la sortie exacte de `x.c`, vide s'il n'affiche rien. Les espaces de fin de ligne et les lignes vides finales sont ignorés |

- Chaque bloc de code d'une page est relié à un fichier de `code/` par `data-source` (fichier entier) ou `data-extrait` (lignes contenues). Seul le code de départ d'un défi porte `data-depart`.
- Chaque correction d'exercice ou de défi qui contient du code a un **programme de test** dans `code/`. Il contient la correction telle qu'affichée et l'exerce sur les cas de l'activité, cas limites compris. Sa sortie attendue est écrite **à la main, d'après le raisonnement**, et non recopiée depuis l'exécution.
- Les noms sont libres. Préfère `NN-sujet.c` : `NN` est le numéro du chapitre.

## Contrôles automatiques

Lance-les depuis le dossier qui contient le site, avec la commande `python` simple. Ne modifie aucune permission.

### `scripts/verifier_c.py <site>`

- **Compile** chaque programme de `code/` avec `gcc -std=c11 -Wall -Wextra -Werror -pedantic` et la bibliothèque.
- **Exécute** chaque programme, avec 10 s au plus et un code de sortie 0 exigé.
- **Compare** la sortie à `x.attendu`.

Un avertissement de GCC est un échec.

### `scripts/verifier_site.py <site>`

**Contrôles statiques**

| Domaine | Contrôle |
|---|---|
| `site.js` | JSON strict, 3 à 10 niveaux complets, pages existantes, aucun `{{…}}` restant |
| `index.html` | `#carte`, et `#sommaire` qui mène à chaque chapitre |
| Chaque page | `lang` et `title` présents ; identifiants uniques ; liens et ressources présents dans le site ; ancres existantes |
| Hors ligne | aucune ressource externe (erreur) ; les liens externes donnent un avertissement |
| Figures | SVG avec `role="img"` et un texte alternatif ; `alt` sur les images |
| Tableaux | chaque `<table>` dans un `<div class="lx-tableau">` |
| Code | chaque `<pre>` déclare un fichier `.c` ou `.h` et correspond à son fichier de `code/` |
| Chapitres | `data-racine`, `data-chapitre` connu, étapes valides, un seul défi en dernier, une correction pour chaque exercice ou défi |
| Sans JavaScript | un sommaire statique dont les liens sont, dans l'ordre, ceux des sections ; chaque laboratoire a son explication fixe (au moins 20 mots) |
| Scripts | ordre de chargement des scripts ; ni `eval` ni `new Function` |

**Dans un navigateur Chromium en mode sans fenêtre**, s'il en trouve un (Edge, Chrome, Chromium, ou la variable `NAVIGATEUR`) :
- il travaille sur une copie temporaire et ouvre chaque page ;
- il relève les erreurs JavaScript ;
- il vérifie que la carte est montée, que le défi est monté et que les figures sont visibles ;
- il rejoue dans le moteur chaque activité montée, selon les contrôles de `references/activites.md` § 3, y compris les `exigences` et `contreExemples` des défis ;
- il **utilise la page comme un étudiant** :
  - laboratoires : chaque bouton est cliqué, deux fois de suite ; **erreur** si la structure change en mémoire sans que rien ne change dans la page, ou si le dessin de départ n'est pas l'état du programme avant `apres` ; **avertissement** si seul l'état chiffré change et que le dessin reste figé ;
  - exercices et défis : il saisit des réponses fausses, puis celle de la correction ; **erreur** si aucun champ n'est utilisable, si « Valider » ne dit rien, si une réponse fausse est acceptée ou si la correction est refusée ;
  - vues : avertissement si un dessin affiché ne change à aucune étape du programme ;
- il suit le **parcours guidé** depuis la carte, progression vide : « Commencer », « Suivant » jusqu'au défi, réponse fausse, bonne réponse, retour à la carte ; **erreur** si un niveau reste fermé, ou s'ouvre trop tôt. La ligne « parcours guidé » donne le nombre de niveaux réussis ;
- il essaie les `contreExemples` : **erreur** si l'un est accepté, ou si un défi « code à écrire » n'en a pas ;
- il mesure les figures (avertissements de lisibilité, `references/pages.md` § Lisibilité des figures) ;
- il recharge chaque chapitre dans un cadre de **375 px** et parcourt ses sections dans l'ordre, la progression enregistrée comme pour un étudiant :
  - **erreur** si une section rend toute la page plus large que l'écran, avec l'élément en cause ;
  - un bloc de code, un tableau ou un sommaire qui défile **dans son cadre** est voulu : il est seulement compté ;
  - **erreur** si le titre du chapitre recouvre le bouton de thème ;
  - **avertissement** si un contenu est coupé par son conteneur.

  Si la largeur réelle obtenue n'est pas 375 px, ou si la mesure ne finit pas dans le délai, le résultat est **NON VÉRIFIÉ**.

Pour chaque page, il note ce qui a été monté, par exemple « simulateurs 1, laboratoires 1, défis 2 », et le bilan à 375 px : compare avec ton plan.

### Erreurs, avertissements et contrôles impossibles

- **ERREUR** : à corriger, puis relance.
- **AVERTISSEMENT** : à examiner. Corrige-le ou justifie-le dans le rapport.
- **NON VÉRIFIÉ**, ou un script qui s'arrête parce qu'un outil manque ou qu'une commande est refusée : rapporte-le tel quel. Ne remplace pas le contrôle par une affirmation, et ne cherche pas d'autre moyen d'exécuter ce qui a été refusé.

## Relecture humaine (les scripts ne la font pas)

Relis chaque chapitre contre cette liste avant de livrer :

1. **Exactitude** : définitions, invariants, complexités justifiées, comportement réel du C (comportements indéfinis nommés comme tels), vocabulaire conforme aux documents fournis.
2. **Cas limites** traités dans le texte, le code et les exercices : vide, un seul élément, premier et dernier, plein ou débordement, `NULL`, libération.
3. **Analogies** : chacune dit où elle cesse d'être valable.
4. **Cohérence**, liste à reporter dans le rapport, point par point :
   - chaque dénombrement du texte (« six opérations », « n + 1 appels ») est recompté dans le code ;
   - chaque nom de fonction, de variable ou de champ d'une figure existe dans le code, avec la même convention ;
   - chaque valeur ou sortie annoncée dans le texte est celle des exemples et de `.attendu` ;
   - le vocabulaire des vues du simulateur est celui du cours (`references/activites.md`) ;
   - chaque affirmation d'une explication de réussite, d'une correction ou de la synthèse est couverte par un cas ou une exigence du défi ;
   - le texte dit ce que montrent la figure, le code et la simulation.
5. **Exercices et défis** :
   - l'énoncé suffit pour répondre ;
   - les indices progressent ;
   - la correction explique la démarche ;
   - chaque retour d'erreur est juste et utile, y compris l'`aide` d'un cas quand une autre faute que celle prévue le fait échouer ;
   - la difficulté monte d'un chapitre à l'autre.
6. **Noyau** (`references/pedagogie.md`) : chaque partie est couverte dans le site.
7. **Honnêteté** : nulle part la simulation n'est présentée comme une compilation ou une exécution réelle.

Les cas de test montrent que le code donne la sortie attendue **sur ces cas**, et les contre-exemples que le défi refuse **ces** solutions fausses. Ils ne prouvent pas qu'un algorithme est correct en général : ne l'affirme pas.

## Rapport final

Écris-le dans ta réponse, sans fichier en plus dans le site. Il contient :
1. le dossier produit, les chapitres, et pour chacun ses activités ;
2. le dernier résultat des deux scripts : nombre de programmes, d'échecs, d'erreurs et d'avertissements, et pages contrôlées dans le navigateur ;
3. les avertissements laissés, avec leur justification, et chaque `data-libre` utilisé ;
4. la liste de cohérence (relecture, point 4) ;
5. les vérifications **non faites** et leur raison, dont les refus de permission ;
6. les écarts avec les documents fournis, et le sens retenu si la notion était ambiguë ;
7. les limites connues du site.
