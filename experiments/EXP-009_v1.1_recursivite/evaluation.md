# Évaluation — EXP-009

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude, en appliquant strictement les grilles comme pour EXP-007 et EXP-008. **Décision de l'étudiant (21/12/2026)** : les notes proposées sont retenues, notamment U2 = 1, D3 = 1 et Y2 = 2, sauf **Q1 = 1** (au lieu de 3). La grille est appliquée strictement : une solution qui ne respecte pas l'exigence de récursivité terminale ne doit pas être acceptée.

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du skill.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : principe et factorielle, puis pile d'appels, puis terminaison et correction, puis récursivité multiple et coût, puis récursivité terminale, puis listes chaînées et synthèse. Renvois explicites (« C'est le même raisonnement qu'une preuve par récurrence (chapitre 3) », « Le chapitre 2 rend ce mouvement visible ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 12 SVG `role="img"`, 2 par chapitre : boîtes emboîtées, substitutions, pile au plus profond, descente et remontée, mesure de `est_pair`, récurrence, arbre de `fibonacci(4)`, Hanoï en 4 états, terminal / non terminal, recette vers la boucle, structure de liste, libération. Ils sont justes (les 12 regardés, `captures/fig-*.png`). Défauts de dessin, comptés en D3 et au registre (n° 2) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « cas de base : 0! = 1, sans appel », « x^0 = 1, même pour x = 0 par convention », « appel terminal : plus rien à faire après », « tout est déjà dans acc », « dégager les n-1 disques du dessus », « l'ancienne liste devient la suite du nouveau » |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 6 exercices et 6 défis gradués : somme des chiffres, somme, `monter`, prévision d'affichage, parité fausse, PGCD, puissance rapide, nombre d'appels, traduction en boucle, inversion terminale, `compter`, suppression avec libération. Corrections détaillées avec cas de base, appel, progression ou mesure, coût ; indices progressifs (jusqu'à 3) |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 35 blocs, tous `language-c`, 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 21 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 21 sorties sur 21 conformes au `.attendu`. Les sorties et nombres annoncés dans le texte sont conformes : 1 puis 120 ; 3210123 ; 0, 5, 6765, 15, 21891 ; 15 appels ; 1, 3, 15 lignes pour Hanoï ; 2 7 3, 3 7 2, longueur 3, somme 12 |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Cas testés par GCC : 0, 1, valeurs limites (`somme(0)`, `monter(0)`, `pgcd(7, 0)`, `pgcd(0, 5)`, `inverser(1200, 0)`, liste vide, liste entièrement supprimée).<br>Ajouts : 9 programmes `cas_*.c`, qui incluent les programmes du site sans les modifier (`somme_chiffres(0)`, `pgcd(5, 0)`, `puissance(0, 0)`, `fibonacci(0)`, `nb_appels(0)`, `hanoi(0, …)`, `inverser(100, 0)`, `factorielle_iter(0)`, `supprimer` sur liste vide, unique maillon, occurrences en tête) : tout est juste (`verification/ajouts/sortie_verifier_c.txt`).<br>Préconditions (n ≥ 0) et dépassement de `int` signalés dans le texte |
| C4 | M | 3 | 3 | proposée par Claude | Complexités vérifiées : n + 1 appels pour factorielle, puissance et les listes ; A(n) = 2F(n + 1) − 1 (A(5) = 15, A(20) = 21 891, A(40) > 300 millions) ; O(log n) pour la puissance rapide (6 appels pour n = 30) et O(n) pour la version à deux appels ; 2ⁿ − 1 déplacements pour Hanoï ; logarithmique pour Euclide (Lamé) ; mémoire O(n) de pile contre O(1) pour la boucle |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes et précises : fonction récursive, cas de base, récursivité directe et croisée, cadre d'appel, descente et remontée, débordement de pile, mesure (variant), précondition, appel terminal, accumulateur, liste comme structure récursive. Aucune imprécision relevée |
| S2 | M | 3 | 3 | proposée par Claude | Complexités justifiées : équations de récurrence lues dans le code, tableau des cas types (O(n), O(log n), O(2ⁿ), O(φⁿ)), profondeur de pile distinguée du nombre d'appels, optimité de Hanoï signalée |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : cas de base, appel récursif, mesure, cadre, descente, remontée, accumulateur ; équivalents anglais donnés (stack frame, stack overflow) |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : ch. 1 (somme des chiffres ; somme), ch. 2 (`monter` ; 3210123), ch. 3 (parité : mesure violée, cas de base 1 ajouté ; PGCD avec ordre des tests), ch. 4 (puissance rapide ; 15), ch. 5 (boucle et ordre des mises à jour ; inversion avec invariant), ch. 6 (`compter` ; `supprimer` qui nettoie le reste avant de libérer). Toutes justes ; programmes de test conformes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis sur l'accueil (fonctions, `if`, boucles, `printf` ; pointeurs, `malloc`, `free` pour le ch. 6) et rappelés aux ch. 1 et 6 ; trois objectifs avec des verbes d'action dans chaque chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Boîtes emboîtées (poupées gigognes), avec une section « Où l'image cesse d'être valable » : les appels sont créés pendant l'exécution, et le calcul se fait au retour |
| P3 | M | 3 | 3 | proposée par Claude | Progression : écrire, puis exécuter (pile), puis prouver, puis coûter, puis optimiser (terminal, boucle), puis appliquer à une structure récursive |
| P4 | M | 3 | 3 | proposée par Claude | Six encadrés « Erreur fréquente », reliés au code et souvent doubles : cas de base incomplet et dépassement de capacité, test `n == 0` sauté, précondition oubliée et essais pris pour une preuve, deux appels identiques, ordre des mises à jour dans la boucle, `free(l)` avant `liberer(l->suivant)` |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2. Ouvertures signalées comme telles : mémoïsation, théorème de Lamé, optimisation des appels terminaux, arbres et tri fusion |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets Cours/Laboratoire/Code/Défi, barre de progression, retour à la carte (`captures/1280-*.png`) |
| U2 | M | 1 | 1 | proposée par Claude | À 375 px, 3 sections sur 26 élargissent la page : ch. 4 `#cout` (577 px), `#hanoi` (386), ch. 6 `#synthese` (379) (`captures/journal-u2-375.txt`, `u2-375-*.png`). Dans `#cout`, le bout des lignes est coupé : il faut faire défiler la page horizontalement. Causes, les mêmes qu'EXP-008 : un tableau à 3 colonnes par chapitre (ch. 4 et 6), que le socle ne met pas en forme, et de longs `<code>` dans le texte, rendus insécables par le socle (ex. `return puissance_rapide(x, n / 2) * puissance_rapide(x, n / 2);`). Descripteur 1, « défilement horizontal gênant », comme EXP-008 (registre n° 1) |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes du socle, validés à l'étape 7, clair et sombre, regardés sur 12 pages et 24 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (ch. 2, 4, 6, accueil) : sections visibles (4 sur 4, 5 sur 5, 5 sur 5), figures affichées, corrections en `<details>`, explication fixe du laboratoire, sommaire de l'accueil (6 liens). Perdus : sommaire et onglets du chapitre, coloration du code, activités (`captures/sansjs-*.png`). « Accessible, mise en forme dégradée » = 2, comme EXP-007 et EXP-008 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 12 figures ont `role="img"` et un `aria-label` descriptif (ex. « La pile d'appels au moment le plus profond de factorielle de 3. De bas… ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 119 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours complet, le pas à pas, le laboratoire et les défis (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 12/15, T 12/12. Erreurs bloquantes : 0.

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v1.1`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 3 | 3 | Cours, encadrés, figures, code, laboratoire et défis suivent le kit ; `check-v1.txt` : 0 erreur de structure. Les deux `<table>` sont permis par le skill, sans style propre dans le socle |
| D3 | M | 1 | 1 | Débordements à 375 px à plusieurs endroits (3 sections, voir U2) ; défauts de dessin dans 4 figures (registre n° 2). Tout est lisible à 1280 px dans les deux thèmes. Descripteur 1, comme EXP-008 |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan, titres et textes justes (`captures/1280-index.png`, `journal-parcours.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 4 (`captures/journal-n2-y2.txt`) : Tab passe par Carte, onglets Cours/Code/Défi, thème, sommaire du chapitre (3 sections, Modifier le code, Défi), Copier, code, Télécharger, « Suivant » ; focus visible sur chacun. Entrée sur « Suivant » puis « Précédent » : `#cout` puis `#fibonacci`. La carte (même socle qu'EXP-007) n'a pas été rejouée au clavier |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaire de l'accueil, cours, figures, code, énoncés, indices, corrections et explication fixe du laboratoire sont lisibles |
| R1 | M | 3 | 3 | Parcours complet sur un profil neuf (`journal-parcours.txt`) : la carte passe de « 01 en cours, 02 à 06 verrouillés » à « 01 à 06 terminés », un niveau par défi réussi (« Niveau 02 débloqué », etc.), et le dernier affiche « Défi final accompli » |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture du navigateur (6 niveaux terminés) ; en révision libre, tous les défis sont accessibles |
| L1 | M | 3 | 3 | Ch. 2 : factorielle(n) et fibonacci(m) pas à pas ; la pile d'appels monte et descend, et chaque cadre affiche sa valeur renvoyée (1, 1, 2, 6) (`journal-n2-y2.txt`, `journal-labo.txt`) |
| L2 | A + M | 3 | 3 | `check-v1.txt` : laboratoire monté, 0 avertissement. Les deux opérations marchent, en pas à pas et en « Aller à la fin » (`fibonacci(4)` affiche 3) ; refus expliqué hors bornes (« Saisissez un entier entre 0 et 12 » pour n = 13 et n = −1) |
| L3 | A + M | 3 | 3 | Section fixe « Ce que fait chaque opération », en plus des figures de la pile du cours |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; le laboratoire part de `02-labo.c`, qui est vérifié |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 5 simulateurs (ch. 1 : 12 pas ; ch. 3 : 12 ; ch. 4 : 18 ; ch. 5 : 14 ; ch. 6 : 18, puis jusqu'à la fin) et sur le laboratoire (13 étapes) (`journal-n2-y2.txt`, `y2-*.png`). La ligne courante est surlignée ; cadres, paramètres (dont `acc`), valeurs renvoyées, maillons et libérations suivent chaque étape. Pour `factorielle_acc`, la pile grandit comme sans optimisation, ce que la page annonce.<br>**Une indication peu claire** (socle, déjà relevée dans EXP-008) : à la fin du ch. 6, après `liberer(l)`, la variable `l` de `main` est affichée « → (perdu) », alors que la vue dit « mémoire libérée » et que c'est un pointeur pendant (`y2-06-listes-fin.png`). Descripteur 2 |
| Y3 | M | 3 | 3 | Accueil : « pas par un compilateur ». Chaque simulateur annonce ses limites : arrêt au dépassement de capacité, au bout de 100 appels imbriqués, à 2000 étapes (« alors que le programme compilé par GCC traiterait 20 disques en un instant »), boucles refusées dans les défis du ch. 1 et 5 avec un message clair (« for n'est pas pris en charge dans cette activité ») |
| Q1 | A + M | 3 | 1 | Les 4 corrections de code sont acceptées et les 4 codes de départ refusés (4 cas chacun, dont un cas limite : `somme(0)`, `pgcd(0, 5)`, `inverser(0, 0)`, liste vide). Réponses fausses plausibles refusées : « 3210 », « 3210321 » (ch. 2), « 8 », « 14 » (ch. 4) ; boucle refusée au ch. 1 ; suppression sans `free` refusée au ch. 6 (« 2 maillons restent alloués »).<br>**Limite** : au ch. 5, une solution juste mais **non terminale** est acceptée, alors que l'énoncé exige un appel terminal ; l'explication affirme alors « l'appel récursif est la dernière opération » (`q-05-terminale-non.png`, registre n° 4). La réponse essayée est artificielle (`int r = inverser(…); return r + 0;`). **Retenue : 1**, par application stricte du descripteur « réponse fausse acceptée » (décision de l'étudiant) |
| Q2 | M | 3 | 3 | Retours explicatifs propres à chaque erreur : « Vous n'avez suivi que la descente… », « 8 = F(6) : c'est le nombre de feuilles de l'arbre… », « Presque : n'oubliez pas de compter l'appel initial ». Indices progressifs ; corrections justifiées |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; le défi final combine structure récursive, nouvelle tête renvoyée et libération |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; liens relatifs qui nomment le fichier ; 0 lien cassé |

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 21 programmes de `code/` avec `liste.c` | compilent sans avertissement (options strictes et UBSan) ; 21 sorties conformes | — | `verifier_c.py` (copie de celui d'EXP-008 ; il compile aussi chaque `cas_*.c`) |
| Fonctions des programmes, cas limites | — | 0, 1, `pgcd` avec un argument nul, `puissance(0, 0)`, `hanoi(0, …)`, zéros de fin pour `inverser`, liste vide, unique maillon, occurrences en tête : tout est juste | 9 fichiers `cas_*.c` (programme du site inclus tel quel, `main` renommé) ; sortie dans `sortie_verifier_c.txt` |
| Blocs HTML (35) | extraits de `code/` identiques aux fichiers (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | ergonomique | moyenne (site + limite du socle) | 3 sections à 375 px (ch. 4 et 6) | page large de 379 à 577 px ; tableau des équations de coût, `return puissance_rapide(x, n / 2) * puissance_rapide(x, n / 2);` | même défaut qu'EXP-008 : couper les longs `<code>`, tableaux étroits ; dans le socle, `nowrap` et absence de conteneur défilant | `captures/journal-u2-375.txt` ; `u2-375-*.png` |
| 2 | graphique | mineure | `01-principe` (boîtes), `02-pile` (descente et remontée), `03-terminaison` (mesure), `05-terminale` (accumulateur) | « factorielle(0) » qui coupe le bord de sa boîte ; diagonales qui barrent « f(2) », « f(1) », « renvoie 2 », « renvoie 1 » ; arcs sur les graduations ; titre « terminale : g = factorielle_acc » coupé à droite | élargir les boîtes ; décaler les étiquettes | `captures/fig-clair-*.png` |
| 3 | pédagogique | mineure (socle) | table des variables du simulateur, ch. 6 | « → (perdu) » pour un pointeur pendant | même défaut qu'EXP-008 | `captures/y2-06-listes-fin.png` |
| 4 | pédagogique | moyenne (Q1 = 1) | défi du ch. 5 | solution non terminale acceptée ; explication « l'appel récursif est la dernière opération » affichée quand même | vérifier la forme de l'appel, ou dire dans la page que ce point n'est pas vérifié | `captures/journal-questions.txt` ; `q-05-terminale-non.png` |
| 5 | processus | mineure | trace, après le refus | refus de `cd … && wc … && grep`, puis `Grep` et `Read` | même écart qu'EXP-008 à la règle V1.1 sur les refus | `meta.md`, incident 2 |

Aucune erreur de code C ni aucune erreur scientifique relevée.

## Vérifications non réalisées

- Carte au clavier : non rejouée (même socle qu'EXP-007, où elle a été vérifiée).
- Thème sombre à 375 px : vu par captures de la première section de chaque page seulement.
- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine ; la simulation, elle, compte les maillons restants (défi final).
- Débordement de pile réel (`02-sans-fin.c` avec `compte(-1)`) : non exécuté, la ligne est en commentaire dans le programme.
- Répétition de l'essai : non faite.
- `journal-navigateur.txt` : dans la partie « parcours » de ce premier script, les bonnes réponses des défis-questions (ch. 2 et 4) apparaissent refusées. C'est un défaut du script, qui écrivait dans un autre champ. Les journaux `journal-questions.txt` et `journal-parcours.txt` le remplacent.

## Observations

- **Troisième notion avec la V1.1, même comportement.**
  - Skill déclenché seul ; préparation avec Bash au 2ᵉ appel ; `SOCLE OK`.
  - 1 seul cycle de vérification : 0 erreur et 0 avertissement dès le premier passage.
  - Un refus, suivi d'une lecture avec `Grep` et `Read`, sans PowerShell.
- **Comparé à EXP-003**, la baseline v0 sur la récursivité, avec le même prompt : G5 passe de 1 à 3, P de 14/15 à 15/15, U de 9/15 à 12/15 ; S et T restent à 12/12.
- **Défauts communs aux trois essais V1.1** : débordement à 375 px (tableaux, longs `<code>`), étiquettes recouvertes dans les figures, « (perdu) » du simulateur, autre forme après un refus. Ils confirment la liste du journal pour la prochaine version du skill.
- **Nouveau** : une contrainte d'énoncé (appel terminal) que le défi ne vérifie pas.
- **Coût** : 3,93 $ et 13 min 19 s (EXP-008 : 3,94 $, 12 min 36 s).
