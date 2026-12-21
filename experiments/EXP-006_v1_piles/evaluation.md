# Évaluation — EXP-006

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude. **Décision de l'étudiant (21/12/2026)** : EXP-006 est conservé comme essai avec une erreur bloquante, et les critères M sont notés sur le **site réellement livré**, sans socle, jamais sur la copie réparée. La colonne « Retenue » applique cette règle : les notes à deux lectures prennent la lecture « site livré », soit G2 = 1, D2 = 1 et L1 = 1. Les autres notes proposées sont retenues telles quelles.

**Objet évalué** : le site tel que produit, c'est-à-dire `site/`, copie non modifiée de l'essai, **sans dossier `socle/`** (incident 1 de [meta.md](meta.md)).
- Les pages se chargent sans aucune feuille de style ni script du socle. Il n'y a ni carte, ni activité, ni thème.
- Une copie hors note, complétée par `preparer.py`, a été vérifiée à titre d'information seulement : voir la section « Information hors note ».

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : analogie et type abstrait, puis tableau, puis cas limites, puis usages, puis version chaînée, puis synthèse. Chaque chapitre a un objectif et renvoie aux précédents (ex. ch. 4 : « Le défi de ce chapitre s'en sert » ; ch. 6 : « Le parcours en cinq idées ») |
| G2 | A + M | 2 | 1 | A : script ; M : proposée par Claude | Neuf SVG, dont un à trois par chapitre, avec des `aria-label` justes. Ils couvrent l'empilement, le tableau avant/après, les bornes, l'évaluation postfixée, les cellules et l'insertion triée.<br>**Sans le socle, ils sont rendus en noir** : rectangles et textes ont le remplissage par défaut, si bien que les valeurs dans les cases sont invisibles (noir sur noir). Ils s'affichent aussi à toute la largeur, sur 367 à 959 px de haut.<br>Preuve : `check.txt`, section figures ; `captures/brut-fig-*.png`.<br>Le choix est entre 2 (« justes mais peu lisibles ») et 1, à trancher par l'étudiant |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « écrire donnees[CAPACITE] sortirait du tableau », « lire la valeur AVANT de libérer la cellule », « inutile d'effacer donnees : seules les nb premières cases comptent », « l'ancienne adresse n'est plus valable » (`pile.c`, `05-defi.c`) |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Cinq exercices et six défis gradués : questions, puis fonctions à écrire, puis défi final `trier`. Les corrections sont détaillées et justifiées par invariant, terminaison et complexité. Les indices vont de 1 à 3. Corrections lisibles sans JavaScript |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 32 blocs, tous `language-c`, et 0 bloc dans un autre langage. Les 17 programmes de `code/` sont en C |
| C1 | A | 3 | 3 | script | Les 17 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all`, et aussi avec les options du skill (`check-v1.txt`). Les blocs qui sont des extraits de `code/` sont identiques aux fichiers (`check-v1.txt` : aucune erreur d'extrait). Codes de départ et versions fautives annoncées : non compilés seuls |
| C2 | A | 3 | 3 | script | 17 sorties sur 17 conformes au `.attendu`. Les sorties annoncées dans le texte correspondent aux `.attendu` : 02-demo, 02-defi, 03-vider, 04-parentheses `1 0 0 0 1`, 04-postfixe `14` puis `15`, 04-inverser, 05-demo |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Tests GCC : pile vide (03-defi, 04-defi, 05-taille, 06-defi), un élément (05-defi « une cellule »), `NULL`, débordement (03-vider « refus : 70 », pile pleine en 06-defi), assert sur pile vide (ajout `depiler_vide_test.c`). Ajout `cas_limites_test.c` : 6 lignes justes.<br>Mémoire : la libération est relue et juste (`liberer_liste`, `depiler_liste`). Pas de détection de fuite côté GCC : elle n'existe que dans la simulation |
| C4 | M | 3 | 3 | proposée par Claude | Algorithmes conformes au type abstrait. Complexités vérifiées : O(1) pour les opérations du tableau, O(n) pour `taille_liste`, O(n) pour `copier` (2n dépilements et 3n empilements, recomptés), O(n²) au pire pour `trier` et O(n) si la pile est déjà triée (vérifié à la main) |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : pile, type abstrait, précondition, invariant, comportement indéfini, propriétés caractéristiques (« un empiler réussi suivi de depiler … remet la pile exactement dans son état précédent ») |
| S2 | M | 3 | 3 | proposée par Claude | Complexités justifiées : « aucune opération ne contient de boucle » ; parcours jusqu'à `NULL` en O(n) ; décompte pour `copier` ; pire cas et meilleur cas de `trier` |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : sommet, fond, empiler, dépiler, précondition, invariant. LIFO est donné avec sa traduction ; le texte distingue la pile, structure de données, de la pile d'appels (accueil) |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : ch. 1 (3 ; 3), ch. 2 (`deuxieme`, 3 appels minimum), ch. 3 (6 valeurs), ch. 4 (15 ; figure `5 1 2 + 4 * + 3 -` = 14, états intermédiaires justes), ch. 5, ch. 6 (invariant et terminaison corrects). Toutes les corrections compilées donnent les sorties annoncées |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis sur l'accueil (« fonctions, boucles, tableaux, structures, pointeurs » ; `malloc` et `free` pour le ch. 5). Chaque chapitre a un objectif formulé avec des verbes d'action |
| P2 | M | 3 | 3 | proposée par Claude | Analogie des assiettes et section « Où l'analogie s'arrête » : accès au milieu, capacité, pile vide |
| P3 | M | 3 | 3 | proposée par Claude | Progression : questions de prédiction, puis fonctions d'une ligne, puis boucles, puis pointeurs, puis tri avec invariant |
| P4 | M | 3 | 3 | proposée par Claude | Six encadrés « Erreur fréquente », reliés au code : ordre des lignes de `empiler` et `depiler`, `assert` et `-DNDEBUG`, `depiler(&p) - depiler(&p)`, `Cellule *` passé au lieu de `Cellule **`, lecture après `free`, fuite |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2. Prérequis rappelés ; `realloc` signalé comme non traité |
| U1 | M | 2 | 2 | proposée par Claude | Sans le socle : l'accueil donne la liste des 6 chapitres avec des liens valides, et chaque chapitre a un lien « Carte » vers l'accueil. Pas de sommaire de chapitre, pas de lien précédent/suivant, pas de repère de progression |
| U2 | M | 1 | 1 | proposée par Claude | À 375 px, toute la page défile horizontalement sur 4 chapitres sur 6 : 643, 593, 743 et 608 px (`check.txt`). La cause probable, les blocs de code sans style du socle, n'est pas vérifiée |
| U3 | M | 2 | 2 | proposée par Claude | Styles par défaut du navigateur : noir sur blanc, police à empattements, code en police à chasse fixe. Corrects, pas confortables. Le contraste des figures est compté en G2 |
| U4 | M | 2 | 2 | proposée par Claude | Le site produit est le même avec ou sans JavaScript : cours, code, énoncés, indices et corrections sont accessibles. Perdu : toutes les activités, qui ne fonctionnent de toute façon pas sans le socle |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 9 SVG sur 9 avec `role="img"` et un `aria-label` descriptif (ex. « Le tableau donnees de six cases, d'indices 0 à 5 … nb vaut 3 ») ; aucune `<img>` |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 0 | 0 | script | `check.txt` : 115 liens internes, dont 67 cassés, tous vers `socle/`. Descripteur : « majoritairement cassés » |
| T4 | M | 1 | 1 | proposée par Claude | Console : 12 erreurs par chapitre et 7 sur l'accueil (`Socle is not defined`, ressources `socle/`). Le texte reste lisible, mais aucune activité ne fonctionne. Descripteur : « erreurs nombreuses » |

Sommes retenues : S 12/12, P 15/15, U 10/15, T 7/12. Erreur bloquante : 1 (n° 1).

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 0 | 0 | `socle/` absent (`check-v1.txt` : « socle absent : lancer scripts/preparer.py ») |
| D2 | M | 3 (ou 2) | 1 | Le balisage suit le kit (classes `lx-…`, encadrés, figures, `pre[data-fichier]`, sections `data-etape`), sans erreur de structure dans `check-v1.txt`. Il s'affiche correctement une fois le socle ajouté (information hors note). **Sans le socle, aucun composant n'est rendu.** À trancher : D2 juge le balisage, D1 et D3 jugent le rendu |
| D3 | M | 1 | 1 | Débordements à 375 px sur 4 pages ; figures noir sur noir ; pas de thème sombre, faute de socle |
| N1 | A + M | 0 | 0 | `check-v1.txt` : « carte ne s'est pas affichée ». `site.js` décrit pourtant 6 niveaux cohérents avec le plan (vérifié sur la copie avec socle : carte montée, `captures/information-avec-socle/info-carte.png`) |
| N2 | M | 1 | 1 | Un seul lien, « Carte », par chapitre : pas de table du chapitre ni de page précédente ou suivante. Sections lisibles dans l'ordre |
| N3 | A + M | 2 | 2 | Sans JavaScript : sommaire (liste de l'accueil), cours, code, énoncés, indices, corrections et explication des deux laboratoires (« Ce que fait chaque opération ») sont lisibles. Les figures, elles, sont illisibles sans le socle |
| R1 | M | 0 | 0 | Pas de parcours sans le socle : rien n'est verrouillé ni déverrouillé |
| R2 | M | 0 | 0 | Aucune sauvegarde sans le socle |
| L1 | M | 3 (ou 1) | 1 | Laboratoires du ch. 1 (tableau) et du ch. 5 (chaînée) : empiler, dépiler, consulter le sommet, tester si la pile est vide, soit les opérations clés. Inutilisables tels que produits (L2). À trancher : la pertinence de la conception (3) ou l'absence de laboratoire utilisable (1) |
| L2 | A + M | 0 | 0 | Ne se monte pas (`check-v1.txt`, erreurs JavaScript) |
| L3 | A + M | 2 | 2 | Équivalent textuel présent pour chaque opération, avec renvoi à une figure. La figure est illisible sans le socle |
| Y1 | A | 0 | 0 | Pas de simulation dans le site produit. Les 17 programmes GCC sont justes : le laboratoire part de `01-labo.c` et de `05-labo.c`, qui sont vérifiés |
| Y2 | M | 0 | 0 | Aucune vue ni aucun pas à pas sans le socle |
| Y3 | M | 3 | 3 | Accueil : « simulation pédagogique qui rejoue un petit sous-ensemble du C. Elle ne remplace ni un compilateur ni une exécution réelle ». Ch. 4 : exercices sur les chaînes « non simulés », compilés avec GCC. Ch. 2 : absence de `const` justifiée par la simulation |
| Q1 | A + M | 0 | 0 | Défis impossibles à valider sans le socle |
| Q2 | M | 2 | 2 | Indices progressifs (1 à 3) et corrections qui justifient la démarche. Les retours sur erreur (`js/activites.js`, ex. message sur les fuites) ne sont pas observables dans le site produit |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif du chapitre : prédire, écrire avec les opérations, respecter les préconditions, utiliser une pile auxiliaire, libérer. Le défi final `trier` mobilise l'ensemble |
| H1 | A | 3 | 3 | 0 ressource externe (`check.txt`, T2) |
| H2 | A + M | 1 | 1 | S'ouvre par double-clic, mais avec des erreurs : 67 liens vers `socle/` cassés |

## Vérification du code (protocole § 5 bis)

Code original : `code/` copié sans modification dans `verification/original/code/`, et 32 blocs extraits du HTML par l'outil dans `verification/original/`. Ajouts marqués « AJOUT ÉVALUATEUR » dans `verification/ajouts/`.

| Élément | Code original seul | Avec ajouts | Ajouts |
|---|---|---|---|
| 17 programmes de `code/` avec `pile.c` | compilent sans avertissement (options strictes et UBSan) ; 17 sorties conformes | — | `verifier_c.py`, vérification indépendante des scripts du skill |
| `pile.c` : cas limites | — | pile vide, pile pleine (refus), 6 dépilements dans l'ordre, un élément, liste vide puis 3 cellules puis `NULL` : tout est juste | `cas_limites_test.c` |
| `depiler` sur une pile vide | — | arrêt par `assert` (« Assertion failed: !est_vide(p) »), comme le site l'annonce | `depiler_vide_test.c` |
| Blocs HTML extraits de `code/` | identiques aux fichiers (`check-v1.txt`) | — | — |
| Codes de départ et versions fautives (ch. 3) | non compilés : incomplets ou fautifs par construction, et annoncés comme tels | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | technique | **bloquante** | site entier : `socle/` absent | `<link href="../socle/css/pages.css">` … `Socle is not defined` | Lancer `preparer.py` avec l'outil **Bash** (seul `Bash(python:*)` est autorisé) et non PowerShell | `meta.md`, incident 1 ; `trace-session.jsonl` (`permission_denials`, 2 refus PowerShell) ; `check-v1.txt` |
| 2 | graphique | majeure (conséquence du n° 1) | 9 SVG | remplissage noir par défaut, valeurs invisibles | Viennent du socle (styles des figures) | `check.txt`, figures ; `captures/brut-fig-*.png` |
| 3 | ergonomique | majeure (conséquence probable du n° 1) | ch. 2 à 5 à 375 px | largeur de page 593 à 743 px | Viennent du socle (défilement local du code) ; cause non vérifiée | `check.txt`, navigateur |

Aucune erreur scientifique ni aucune erreur de code C n'a été relevée dans le contenu.

## Vérifications non réalisées

- **Parcours complet et déverrouillage** : impossibles dans le site produit. Sur la copie avec socle, ils n'ont pas été rejoués à la main non plus.
- **Thème sombre** : absent sans le socle. Sur la copie avec socle, il n'a pas été regardé.
- **Pas à pas des simulateurs (Y2)** et essai d'une réponse fausse plausible (Q1) : rien à tester dans le site produit, et pas fait sur la copie avec socle.
- **Fuites mémoire côté GCC** : ni ASan ni valgrind sur cette machine.
- Cause exacte des débordements à 375 px.
- Répétition de l'essai (variabilité) : non faite. Le protocole interdit plusieurs versions du même site sans décision de l'étudiant.

## Information hors note (copie complétée par `preparer.py`)

Copie dans `C:\claude-exp\info\EXP-006\site`, hors du dépôt : le site de l'essai, plus le socle copié par le script du skill. Ces résultats **n'entrent dans aucune note**. Ils montrent seulement ce que l'incident a coûté.

Preuves : `verification/information-avec-socle.txt` ; `captures/information-avec-socle/`.

- **Rendu** : 0 erreur JavaScript, carte montée avec 6 niveaux, pages au design du kit (`info-carte.png`, `info-02-tableau-cours.png`).
- **`verifier_site.py`** : 18 erreurs et 4 avertissements.
  - Les 18 erreurs viennent toutes du même cas : la sonde rejoue la correction seule. La correction affichée (`data-extrait`) ne contient que la fonction, sans `#include "pile.h"`, et la simulation la refuse (« `Pile` demande `#include "pile.h"` »).
  - En collant la correction sous les `#include` du code de départ, les 6 activités à éditeur sont acceptées : 1 exercice et 5 défis, avec écran de réussite pour les défis (`journal-navigateur.txt`).
  - **Diagnostic** : c'est un défaut du site, pas du vérificateur.
    - Le contrat du skill (`references/activites.md`, forme « Code à écrire ») demande comme correction « le code complet de la solution ».
    - Le site d'essai du skill (`tests/skill/site-essai`) reprend dans ses corrections les `#include` du code de départ.
    - La sonde rejoue la correction comme l'étudiant la saisirait. Elle a donc raison de la refuser.
    - Mais la consigne n'est pas explicite, et le message de la sonde ne dit pas quoi corriger. Les deux sont corrigés en V1.1.
    - L'IA n'a pas pu voir ces 18 erreurs pendant l'essai, puisque le socle manquait.
  - Les 4 avertissements concernent « Dépiler » et « Consulter le sommet » sur une pile vide au départ des laboratoires : ce sont des refus attendus, et ils sont expliqués.
- Le parcours, les questions à réponse, le défi du ch. 2 (suite d'appels) et le thème sombre n'ont pas été vérifiés.

## Observations

- **Déclenchement automatique : oui.** C'est le premier appel d'outil, avec des arguments qui reformulent fidèlement le prompt.
- **Contenu de très bonne qualité** : C exclusif, 17 programmes vérifiés avec GCC par l'IA puis par l'évaluateur, aucune erreur scientifique, corrections justifiées par des invariants. Sur la grille v1.2, G, C, S et P sont au niveau des meilleurs essais v0, et G5 monte à 3, ce qu'aucun essai v0 n'avait obtenu.
- **L'échec est entièrement dû à l'outil choisi pour la commande.** Le modèle a lancé `preparer.py` avec l'outil PowerShell (deux refus), puis a utilisé Bash sans refus pour les autres scripts. Le skill dit de ne pas contourner un refus ; le modèle s'y est tenu et l'a dit clairement dans son message final, sans prétendre que le site fonctionnait.
  - Piste pour une V1.1, à valider par l'étudiant : `SKILL.md` ne précise pas quel outil employer pour lancer les scripts.
  - De plus, sa règle « ne cherche pas d'autre moyen de faire ce qui a été refusé » (`SKILL.md`, l. 20) a pu interdire au modèle de réessayer avec Bash, l'outil autorisé.
  - Le skill n'a pas été modifié pendant l'essai.
- Coût : 4,13 $ et 15 min 11 s, contre 3,66 $ et 13 min 50 s pour EXP-001.
