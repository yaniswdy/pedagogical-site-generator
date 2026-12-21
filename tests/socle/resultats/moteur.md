# Résultats des tests du moteur de simulation

Produit par `node tests/socle/tester_moteur.mjs` avec gcc (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r3) 16.2.0. **Aucun échec.** Captures : [moteur.png](moteur.png).

## Programmes C : même sortie et même code de retour que GCC

| Vérification | Résultat |
|---|---|
| piles, « Empiler et dépiler » : accepté par GCC | ok |
| piles, « Empiler et dépiler » : résultat identique (10 étapes) | ok |
| listes, « Construire et parcourir » : accepté par GCC | ok |
| listes, « Construire et parcourir » : résultat identique (31 étapes) | ok |
| recursivite, « Factorielle » : accepté par GCC | ok |
| recursivite, « Factorielle » : résultat identique (18 étapes) | ok |
| piles, « Pile pleine et boucle » : accepté par GCC | ok |
| piles, « Pile pleine et boucle » : résultat identique (49 étapes) | ok |
| piles, « Deux piles : inverser » : accepté par GCC | ok |
| piles, « Deux piles : inverser » : résultat identique (37 étapes) | ok |
| listes, « Inverser, rechercher, libérer » : accepté par GCC | ok |
| listes, « Inverser, rechercher, libérer » : résultat identique (123 étapes) | ok |
| listes, « Suppression au milieu » : accepté par GCC | ok |
| listes, « Suppression au milieu » : résultat identique (40 étapes) | ok |
| recursivite, « Fibonacci, pgcd, puissance » : accepté par GCC | ok |
| recursivite, « Fibonacci, pgcd, puissance » : résultat identique (560 étapes) | ok |
| recursivite, « Récursion mutuelle et affichage » : accepté par GCC | ok |
| recursivite, « Récursion mutuelle et affichage » : résultat identique (117 étapes) | ok |
| recursivite, « Priorités, division, portées » : accepté par GCC | ok |
| recursivite, « Priorités, division, portées » : résultat identique (22 étapes) | ok |

## Programmes aléatoires

| Vérification | Résultat |
|---|---|
| 851 programmes terminés par le moteur : tous identiques à GCC -O0 | ok |
| 851 programmes terminés par le moteur : tous identiques à GCC -O2 | ok |
| 649 programmes arrêtés par le moteur : GCC y détecte aussi un comportement indéfini (648 à l’exécution, après exactement la même sortie ; 1 dès la compilation, sur la même ligne) | ok |
| 100 programmes acceptés : GCC n’y détecte aucun comportement indéfini | ok |
| Autres programmes tirés, arrêtés avec un message (division par zéro, dépassement…) et donc sans résultat final à comparer : 649 « execution » | information |

## Instructions non prises en charge : du C correct, refusé avec un message

| Vérification | Résultat |
|---|---|
| tableau | ok |
| `char` | ok |
| `double` | ok |
| `switch` | ok |
| `do … while` | ok |
| `continue` | ok |
| `? :` | ok |
| `&` bit à bit | ok |
| `<<` | ok |
| conversion `(int)` | ok |
| affectation dans une condition | ok |
| affectations en chaîne | ok |
| `i++` dans une expression | ok |
| `++i` seul | ok |
| `const` | ok |
| `sizeof` seul | ok |
| pointeur vers `int` | ok |
| déréférencement | ok |
| lecture d’un tableau de structure | ok |
| copie de structure | ok |
| initialisation de structure | ok |
| nombre octal | ok |
| nombre hexadécimal | ok |
| `%s` dans `printf` | ok |
| format `%5d` | ok |
| `scanf` | ok |
| virgule entre expressions | ok |
| instruction sans effet | ok |
| `malloc` hors de l’activité | ok |
| ordre d’évaluation non fixé par le C | ok |
| ordre non fixé dans `printf` | ok |
| fonction, dans une activité limitée à `main` | ok |
| `#define` | ok |
| variable globale | ok |
| en-tête inconnu | ok |
| définition de structure | ok |
| pointeur de pointeur | ok |
| ordre non fixé, effet caché dans une fonction | ok |

## Programmes faux : refusés par le moteur comme par GCC

| Vérification | Résultat |
|---|---|
| point-virgule oublié | ok |
| parenthèse oubliée | ok |
| accolade oubliée | ok |
| expression incomplète | ok |
| commentaire non fermé | ok |
| variable non déclarée | ok |
| double déclaration | ok |
| fonction inconnue | ok |
| mauvais nombre d’arguments | ok |
| mauvais type d’argument | ok |
| `&` oublié | ok |
| champ inconnu | ok |
| `->` au lieu de `.` | ok |
| valeur d’une fonction `void` | ok |
| `%d` sans valeur | ok |
| `break` hors boucle | ok |
| `else` sans `if` | ok |
| affectation à une valeur | ok |
| `stdio.h` oublié | ok |
| fonction utilisée avant sa déclaration | ok |
| `return` sans valeur | ok |
| pointeur affecté à un entier | ok |

## Opérations invalides à l’exécution (comportement indéfini en C, donc non comparable à GCC)

| Vérification | Résultat |
|---|---|
| dépiler une pile vide | ok |
| pile non initialisée | ok |
| variable non initialisée | ok |
| division par zéro | ok |
| reste par zéro | ok |
| dépassement d’un `int` | ok |
| pointeur `NULL` | ok |
| mémoire déjà libérée | ok |
| double `free` | ok |
| `free` d’une variable locale | ok |
| champ non initialisé | ok |
| adresse d’une variable disparue | ok |
| liste qui boucle | ok |
| `return` manquant | ok |
| mémoire jamais libérée : signalée à la fin | ok |

## Garde-fous

| Vérification | Résultat |
|---|---|
| boucle infinie arrêtée | ok |
| `for (;;)` arrêté | ok |
| récursion sans cas d’arrêt arrêtée | ok |
| limite d’étapes réglable | ok |
| expression trop imbriquée | ok |
| programme trop long | ok |
| texte JavaScript saisi : jamais exécuté, toujours refusé avec un message | ok |
| noms sensibles en JavaScript : de simples variables | ok |
| aucun `eval`, `new Function` ni minuterie à texte dans le socle | ok |

## Suivi des états

| Vérification | Résultat |
|---|---|
| empiler 20 : les changements sont exactement `donnees[1]` et `sommet` | ok |
| après la fin, plus aucune étape | ok |
| réinitialiser puis rejouer donne exactement les mêmes étapes | ok |
| un état déjà reçu ne change plus ensuite | ok |
| factorielle : appels et retours dans l’ordre | ok |
| factorielle : chaque retour annonce la bonne valeur | ok |
| liste : relier un maillon ne change que le champ `suivant` concerné | ok |

## Forme du programme (exigences de méthode des défis) : conformes et contre-exemples justes mais interdits

| Vérification | Résultat |
|---|---|
| terminale avec accumulateur (conforme) : juste (même sortie que GCC) | ok |
| terminale avec accumulateur (conforme) : forme reconnue | ok |
| procédure : appel en dernière instruction (conforme) : juste (même sortie que GCC) | ok |
| procédure : appel en dernière instruction (conforme) : forme reconnue | ok |
| récursive non terminale (contre-exemple de « terminale ») : juste (même sortie que GCC) | ok |
| récursive non terminale (contre-exemple de « terminale ») : forme reconnue | ok |
| procédure : appel suivi d’une instruction (contre-exemple de « terminale ») : juste (même sortie que GCC) | ok |
| procédure : appel suivi d’une instruction (contre-exemple de « terminale ») : forme reconnue | ok |
| boucle (contre-exemple de « récursive » et « sans-boucle ») : juste (même sortie que GCC) | ok |
| boucle (contre-exemple de « récursive » et « sans-boucle ») : forme reconnue | ok |
| limite connue : la récursion croisée (f → aux → f) n’est pas vue comme un appel de f à elle-même : juste (même sortie que GCC) | ok |
| limite connue : la récursion croisée (f → aux → f) n’est pas vue comme un appel de f à elle-même : forme reconnue | ok |
| programme refusé par le moteur : pas de forme (les cas le signalent déjà) | ok |

## Affichage synchronisé (Edge)

| Vérification | Résultat |
|---|---|
| pas à pas : ligne surlignée, variable et explication correspondent | ok |
| la vue de la pile suit | ok |
| la simulation annonce qu’elle n’est pas une compilation | ok |
| la liste de ce qui est pris en charge vient de l’activité | ok |
| réinitialiser vide la console, les variables et la vue | ok |
| pause : l’exécution s’arrête où elle en est | ok |
| reprise jusqu’à la fin, sortie complète | ok |
| modifier le code remet la simulation à zéro | ok |
| instruction non prise en charge : ligne marquée, message, rien n’est exécuté | ok |
| opération invalide : arrêt sur la ligne fautive | ok |
| du HTML saisi reste du texte | ok |
| liste : la vue montre les maillons et le pointeur | ok |
| récursivité : un contexte par appel, avec ses propres variables | ok |
| 390 × 844 : pas de défilement horizontal | ok |
| 768 × 1024 : pas de défilement horizontal | ok |
| aucune erreur JavaScript | ok |
