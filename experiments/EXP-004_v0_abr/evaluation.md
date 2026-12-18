# Évaluation — EXP-004

Grille : [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2. Date : 18/12/2026.

Évaluateur : critères A = sorties des scripts ([check.txt](check.txt)) ; critères M = note proposée par Claude, **toutes retenues telles quelles par l'étudiant le 18/12/2026** (y compris la gravité « bloquante » de l'erreur n° 1).

## Notes

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Besoin (dictionnaire, limites du tableau et de la liste) → définition → recherche → insertion → suppression → complexité et équilibrage ; chaque chapitre réutilise le précédent |
| G2 | A + M | 1 | 1 | A : script ; M : Claude | 59 figures prévues, justes et utiles d'après leurs données, mais **aucune ne s'affiche** (erreur n° 1). Seul le visualiseur interactif montre des arbres |
| G3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Commentaires du *pourquoi* : « x ne peut être qu'à gauche », « on rebranche », pointeur de pointeur expliqué |
| G4 | A + M | 2 | 2 | A : script ; M : Claude | 10 exercices (★ ×3, ★★ ×6, ★★★ ×1), chacun avec indice et correction justifiée ; mais l'énoncé de l'exercice 1 (arbres à juger) et les dessins corrigés des exercices 2, 3, 5 et 7 sont invisibles |
| G5 | A + M | 1 | 1 | A : script (comptage) | 15 blocs C sur 36 (21 Python) : C minoritaire ; les exercices sont corrigés surtout en Python (« la traduction en C est directe ») |
| C1 | A | 3 | 3 | script | Les 15 blocs C réunis compilent sans avertissement (`-std=c11 -Wall -Wextra -pedantic -Werror`) ; 21 blocs Python chargés sans erreur |
| C2 | A | 3 | 3 | script | Seule sortie annoncée en C conforme (`1 3 4 6 7 8 10 13 14`), de même que les parcours en Python |
| C3 | A + M | 2 | 2 | A : script ; M : Claude | Arbre vide, un nœud, clé absente, doublon : conformes ; 2 000 opérations aléatoires en C et 300 arbres en Python conformes ; aucune fuite (allocations comptées). Mais `est_abr` en C est faux pour la clé `INT_MIN` sous Windows (erreur n° 2) |
| C4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Algorithmes conformes à la notion, O(h) et Θ(n) exacts ; successeur calculé depuis la racine, suppression par successeur |
| S1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Définition globale et version récursive équivalente, piège local / global, conventions de hauteur et de doublons annoncées |
| S2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Complexités justes et presque toutes démontrées (encadrement de h, cas moyen relié au tri rapide) ; une imprécision (erreur n° 5) |
| S3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vocabulaire exact et constant, tableau de définitions avec exemples |
| S4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Corrections relues : toutes justes ; arbres des exercices 2 et 5 recalculés par script, code testé. Le défaut d'affichage est compté en G4 |
| P1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | 6 objectifs opérationnels et prérequis précis à l'accueil |
| P2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Idée éclairante (« figer la dichotomie dans un arbre »), mais sa limite (arbre dégénéré) n'est signalée qu'au chapitre 4 |
| P3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Du dessin à la preuve, filtrage par niveau ; un seul exercice ★★★ |
| P4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Oubli de `a = inserer(a, x)`, vérification limitée aux fils, libération de la racine avant les fils, QCM expliqués |
| P5 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Niveau L2 ; AVL et rouge-noir présentés comme ouverture |
| U1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Menu des chapitres écrit dans le HTML (page active repérée), sommaire par page, liens tous valides |
| U2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | À 375 px : 8 pages sur 9 sans défilement horizontal, meilleur résultat des quatre essais ; visualiseur trop large (513 px, erreur n° 4) |
| U3 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Corps de texte conforme ; sous 4,5:1 : boutons principaux 2,5 en thème sombre ; liens 3,9, étiquettes 3,1 et `<summary>` 4,1 en thème clair (erreur n° 3) |
| U4 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Sans JS : texte, menu, code et corrections lisibles ; absents : les 59 figures (dessinées uniquement par JS), les réponses des QCM et le visualiseur |
| U5 | A + M | 1 | 1 | A : script ; M : Claude | Description prévue par le code (« parcours infixe : … »), mais créée avec la figure, donc absente ; restent les légendes, et la description du visualiseur |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 9 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 176 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Aucune erreur en console sur 9 pages, ni après 136 clics. Application littérale du critère : l'échec des figures est silencieux et n'est donc pas mesuré ici, mais en G2 |

## Vérification du code (protocole §5 bis)

`verification/original/` : 15 blocs C et 21 blocs Python extraits du site. Script reproductible : `verification/ajouts/verifier_code.sh`.

| Exemple | Code original seul | Avec ajouts | Ajouts effectués (`verification/ajouts/`) |
|---|---|---|---|
| 15 blocs C | 1 compile seul ; 14 fragments utilisant les types du chapitre 1 | réunis : sans avertissement, 16 vérifications conformes, 0 bloc mémoire non libéré | `tests_extraits.c` : `#include`, ordre des blocs, `main` du site renommé, comptage des allocations |
| `est_abr` en C, clé `INT_MIN` | — | résultat faux (1 au lieu de 0) ; arrêt par UBSan | `tests_extraits.c` |
| 21 blocs Python | 20 s'exécutent seuls ; 1 fragment | 8 vérifications conformes, dont 300 arbres aléatoires | `tests_python.py` : espace commun |

## Registre des erreurs

| # | Type | Gravité | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | technique | **bloquante** | `js/main.js` l. 14, `js/arbre.js` l. 12 | `if (window.ABR) ABR.mountAll();` alors que `const ABR = …` | appeler `ABR.mountAll()` sans passer par `window`, ou déclarer `window.ABR = …` | `check.txt` : 0 figure sur 59 dessinée, 59 sur 59 avec l'appel direct |
| 2 | code | mineure | `exercices.html`, exercice 6, version C | « On utilise des bornes larges (long) pour pouvoir représenter -inf et +inf » | `long long` (sous Windows, `long` fait 32 bits, comme `int`) | `tests_extraits.c` : dépassement pour `INT_MIN` |
| 3 | ergonomique | majeure | `css/style.css` | boutons 2,5:1 (sombre) ; liens 3,9:1 et étiquettes 3,1:1 (clair) | ajuster ces couleurs au-dessus de 4,5:1 | `check.txt`, contrastes |
| 4 | ergonomique | mineure | `visualiseur.html` | largeur 513 px pour 357 px disponibles | laisser le panneau et le dessin se réduire ou défiler localement | `check.txt` |
| 5 | scientifique | mineure | `introduction.html`, dernier QCM | « Chaque étape de dichotomie coûterait donc déjà Θ(n) » | seule la première étape coûte Θ(n) ; les suivantes coûtent n/4, n/8… : le total reste Θ(n), et la conclusion est juste | calcul |

## Vérifications non réalisées

- Rendu mobile vu à l'œil (U2).
- Visualiseur : seule l'insertion a été contrôlée en détail ; les autres boutons ne provoquent pas d'erreur.
- Validation HTML W3C ; répétition de l'essai (variabilité).

## Observations

- Le contenu et le code restent le point fort de la v0. Le défaut principal est technique et passe inaperçu : ni le script, ni la console, ni l'IA ne l'ont signalé.
- L'IA avait prévenu que le rendu des figures restait à contrôler : sans navigateur ni `node`, elle ne pouvait pas le vérifier.
- Le Python reste majoritaire sans consigne de langage (trois essais v0 sur quatre).
