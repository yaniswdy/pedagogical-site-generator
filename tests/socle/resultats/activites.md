# Résultats des tests des laboratoires et des défis

Produit par `node tests/socle/tester_activites.mjs`, sous Edge et avec GCC. **Aucun échec.** Captures : [activites.png](activites.png).

## Programmes des pages : acceptés par GCC sans avertissement, même résultat que la simulation

| Vérification | Résultat |
|---|---|
| piles : exemple modifiable | ok |
| listes : exemple modifiable | ok |
| listes : correction du défi, essai 1 | ok |
| listes : correction du défi, essai 2 | ok |
| recursivite : exemple modifiable | ok |
| recursivite : correction du défi, essai 1 | ok |
| recursivite : correction du défi, essai 2 | ok |
| recursivite : correction du défi, essai 3 | ok |

## Laboratoire des piles

| Vérification | Résultat |
|---|---|
| état de départ : 10 20 30 | ok |
| empiler 42 : vue, état et journal concordent | ok |
| consulter : valeur affichée, pile inchangée | ok |
| dépiler : 42 retiré | ok |
| pile pleine : refus expliqué, rien n’est écrit | ok |
| le programme construit donne la même pile avec GCC | ok |
| valeur non entière refusée avant toute instruction | ok |
| dépiler une pile vide : refusé, instruction non gardée | ok |
| le laboratoire continue après un refus | ok |
| « Modifier ce programme » ouvre le même programme dans l’éditeur | ok |
| rejoué dans l’éditeur, il donne le même état que le laboratoire | ok |

## Laboratoire des listes

| Vérification | Résultat |
|---|---|
| départ : deux maillons reliés, deux pointeurs | ok |
| insérer après p : les quatre étapes sont montrées | ok |
| les flèches suivent les liens | ok |
| p avance jusqu’à NULL | ok |
| avancer depuis NULL : refusé et expliqué | ok |
| retirer la tête : p désigne une mémoire libérée, signalée | ok |
| le programme construit donne la même liste avec GCC | ok |

## Laboratoire de la récursivité

| Vérification | Résultat |
|---|---|
| pas à pas : l’étudiant commande | ok |
| cas d’arrêt : quatre appels empilés, le dernier renvoie 1 | ok |
| remontée : 1, 1, 2, 6, puis r = 6 | ok |
| sans cas d’arrêt atteint : arrêt expliqué, programme inchangé | ok |

## Thèmes clair et sombre

| Vérification | Résultat |
|---|---|
| bascule de thème : contraste du texte ≥ 4,5 dans les deux thèmes | ok |
| thème retenu d’une page à l’autre | ok |

## Exercices et défis

| Vérification | Résultat |
|---|---|
| indices et correction cachés au départ | ok |
| sans réponse : demandé, non compté | ok |
| réponse fausse : retour propre à cette erreur | ok |
| bonne réponse : rejouée, puis expliquée | ok |
| un exercice ne valide pas le niveau | ok |
| défi : état faux décrit précisément | ok |
| indices donnés un par un | ok |
| nombre d’appels limité | ok |
| pile vidée : expliqué | ok |
| réussite : niveau suivant débloqué, score sans pénalité des essais faux, 2 indices (10 − 2) | ok |
| après réussite, la correction est visible sous l’écran de réussite | ok |
| liste, exercice : erreur de maillon expliquée | ok |
| liste, exercice : autre ordre correct accepté | ok |
| code incomplet : essai, attendu et obtenu affichés | ok |
| liens dans le mauvais ordre : boucle détectée | ok |
| erreur de syntaxe : ligne indiquée et marquée | ok |
| instruction non prise en charge : dite comme telle, pas comme une faute | ok |
| rien n’a été exécuté : la vue ne garde pas l’essai précédent | ok |
| fonction renommée : erreur située dans le programme de vérification | ok |
| correction proposée après trois erreurs | ok |
| correction lisible | ok |
| « Code de départ » rend le texte initial | ok |
| modifier le code pendant la vérification l’annule | ok |
| code juste : niveau validé | ok |
| récursivité, exercice : réponse 3 expliquée | ok |
| réponse codée en dur : rejetée par un autre essai | ok |
| boucle interdite dans ce défi : signalée | ok |
| cas d’arrêt oublié : arrêt expliqué | ok |
| exigence « récursive » : solution récursive acceptée | ok |
| exigence « récursive » : formule juste sans appel récursif refusée | ok |
| exigence « terminale » : accumulateur et appel terminal acceptés | ok |
| exigence « terminale » : solution juste mais non terminale refusée, ligne indiquée | ok |
| exigence « terminale » : récursion directe non terminale refusée (cas d’EXP-009) | ok |
| exigences : une solution fausse reste jugée d’abord sur les essais | ok |
| dernier défi : cours terminé | ok |

## V2.1 : défauts constatés d’EXP-010 à EXP-013

| Vérification | Résultat |
|---|---|
| laboratoire dont « apres » vide la structure : état de départ visible | ok |
| … et l’insertion reste visible | ok |
| question sans champ dans la page : un champ est ajouté | ok |
| … il refuse une réponse fausse | ok |
| … et accepte la bonne | ok |
| question sans programme : aucune vue vide | ok |
| valider sans aucun appel : dit quoi faire | ok |
| programme sans structure de la notion : vue cachée, variables gardées | ok |
| … elle revient avec la structure, dite « non initialisée » et non vide | ok |
| titre long à 375 px : il ne recouvre pas le bouton de thème | ok |
| titre long à 1000 px : il ne recouvre pas le bouton de thème | ok |

## Affichage, clavier et lecture sans JavaScript

| Vérification | Résultat |
|---|---|
| piles, 390 × 844 : pas de défilement horizontal | ok |
| listes, 390 × 844 : pas de défilement horizontal | ok |
| recursivite, 390 × 844 : pas de défilement horizontal | ok |
| piles, 768 × 1024 : pas de défilement horizontal | ok |
| listes, 768 × 1024 : pas de défilement horizontal | ok |
| recursivite, 768 × 1024 : pas de défilement horizontal | ok |
| piles, 1180 × 800 : pas de défilement horizontal | ok |
| listes, 1180 × 800 : pas de défilement horizontal | ok |
| recursivite, 1180 × 800 : pas de défilement horizontal | ok |
| Entrée dans le champ lance l’opération | ok |
| animations actives : état final juste, aucun élément animé oublié (pile) | ok |
| animations actives : maillon retiré effacé, nouveau maillon en place (liste) | ok |
| aucune erreur JavaScript | ok |
| piles : énoncés, indices, corrections, explication du laboratoire et code présents | ok |
| listes : énoncés, indices, corrections, explication du laboratoire et code présents | ok |
| recursivite : énoncés, indices, corrections, explication du laboratoire et code présents | ok |
