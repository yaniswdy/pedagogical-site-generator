# Évaluation — EXP-007

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude. **Décision de l'étudiant (21/12/2026)**, après son propre test du site : il demande de vérifier N2 et Y2, de trancher S1 et U4 en appliquant strictement la grille, et de finaliser. La colonne « Retenue » reprend les notes ainsi établies.

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du skill.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : LIFO et type abstrait, puis tableau, puis chaînage, puis pile d'appels, puis algorithmes, puis synthèse. Chaque chapitre a ses objectifs, ses prérequis et des renvois explicites (ex. ch. 5 : « plutôt que la récursivité du chapitre 4, utilisez une pile auxiliaire ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 14 SVG `role="img"`, de 1 à 3 par chapitre. Ils accompagnent chaque opération clé : empiler et dépiler en tableau et en chaînage (en 3 étapes), cadres d'appel, factorielle, transvasement, parenthésage, postfixe, insertion triée. Ils sont justes et lisibles dans les deux thèmes (`captures/fig-*.png`). Défaut de dessin, compté en D3 : ch. 3, figure « dépiler », l'étiquette « pile, ancienne » touche le titre « 2. descendre le sommet », et « NULL » déborde de sa case |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « lire AVANT de libérer », « aucune case libre : la pile est inchangée », « dépilé en premier : l'opérande de droite », « l'ancien sommet sort de la pile... mais sa valeur est encore dans la case » |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 8 exercices et 6 défis gradués : trace, puis cases du tableau, puis affichage, puis fuites, puis erreur après `free`, puis profondeur, puis parenthèses, puis postfixe, puis `trier`. Corrections détaillées, avec invariants, terminaison, coûts et cas limites. Indices progressifs (jusqu'à 3) |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 32 blocs, tous `language-c`, 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 17 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 17 sorties sur 17 conformes au `.attendu`. Les sorties annoncées dans le texte sont conformes : 7 9 2 ; 8 5 3 ; « 2 7 puis 3 9 » ; 1 1 0 0 0 1 ; 18 et 14 ; 24 |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Cas testés par GCC : pile vide (`afficher_pile`, `fond`, `trier`, `afficher_fond_d_abord`), un élément, pile pleine (`empiler_deux`, `fond`, `trier`), `NULL` (`retirer` sur un élément), libération (`vider_c`, `retirer`).<br>Ajouts : `cas_limites_test.c` (toutes les sorties justes, `vider_c` sur pile vide) et `depiler_vide_test.c` (arrêt par `assert`).<br>Pas de détection de fuite côté GCC ; la simulation, elle, les détecte |
| C4 | M | 3 | 3 | proposée par Claude | Complexités vérifiées : O(1) pour les opérations, O(n) pour `vider_c`, `fond` (2n déplacements) et `afficher_fond_d_abord` (n + 1 appels, O(n) de mémoire), O(n²) au pire pour `trier`, avec un pire cas juste (pile en ordre inverse) |
| S1 | M | 2 | 2 | proposée par Claude | Définitions justes : pile, sommet, fond, type abstrait, invariant, précondition, cadre d'appel, notation postfixée. **Une imprécision** : l'objectif du ch. 1 et la synthèse parlent de « cinq opérations », alors que le ch. 1 en présente six (`initialiser`, `est_vide`, `est_pleine`, `empiler`, `depiler`, `sommet`), et la synthèse ajoute « toutes au sommet », ce qui est faux pour `initialiser`. Application stricte du descripteur 2 (« justes, une imprécision ») |
| S2 | M | 3 | 3 | proposée par Claude | Complexités justifiées : absence de boucle, coût de `malloc` et `free` signalé, profondeur de récursion, borne n(n − 1)/2 sur les retours de `trier` |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : sommet, fond, taille, empiler, dépiler, précondition, cadre. Équivalents anglais donnés (LIFO, FIFO, stack frame, stack overflow) |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : ch. 1 (2 ; 3 appels), ch. 2 (7 ; `empiler_deux`), ch. 3 (2 cellules perdues ; erreur à la ligne 3), ch. 4 (4 cadres), ch. 5 (14 ; parenthèses ; `fond`), ch. 6 (`trier` : invariant, terminaison, cas limites). Toutes justes ; programmes de test conformes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis sur l'accueil et dans chaque chapitre ; objectifs formulés avec des verbes d'action |
| P2 | M | 3 | 3 | proposée par Claude | Pile d'assiettes, avec ses limites (« L'image s'arrête là où commencent les règles du type pile ») ; comparaison avec la file ; limite de l'analogie de la pile d'appels (accès aux cadres inférieurs par adresse) |
| P3 | M | 3 | 3 | proposée par Claude | Progression : prédiction, puis lecture du code, puis fonction « tout ou rien », puis mémoire, puis récursivité, puis pile auxiliaire, puis tri avec invariant |
| P4 | M | 3 | 3 | proposée par Claude | Neuf encadrés « Erreur fréquente », reliés au code : pile vide, `initialiser` oublié, taille et indice confondus, trois erreurs mémoire, `return &x`, cas d'arrêt oublié, opérandes inversés, ordre des conditions de `&&` |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2. Les notions avancées (Valgrind, `-DNDEBUG`, `realloc`, parcours de graphes) sont signalées comme des ouvertures |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets Cours/Code/Défi, barre de progression, retour à la carte (`captures/1280-*.png`) |
| U2 | M | 2 | 2 | proposée par Claude | À 375 px, 6 pages sur 7 font 375 px de large. Le ch. 5 fait 461 px : la barre des sections du chapitre, un composant du socle, déborde avec 3 sections aux titres longs (`check.txt`, `captures/375-clair-05-algos.png`). Le texte reste lisible |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes du socle, validés à l'étape 7, clair et sombre, regardés sur 12 pages et 28 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript : sections visibles (4 sur 4), figures affichées (3 sur 3), 3 corrections en `<details>`, sommaire de l'accueil (6 liens). Perdus : sommaire et onglets du chapitre, coloration du code (réduit à 0,88 em, défaut connu du socle), activités (qui ont un équivalent textuel) (`captures/sansjs-*.png`). Application stricte : « accessible, mise en forme dégradée » = 2, comme pour EXP-001 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Toutes les figures ont `role="img"` et un `aria-label` descriptif (ex. « Empiler 7 sur la pile 4, 1. Étape 1 : malloc crée une cellule… ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 118 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours complet (`journal-navigateur.txt`) |

Sommes retenues : S 11/12, P 15/15, U 13/15, T 12/12. Erreurs bloquantes : 0.

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v1.1`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 3 | 3 | Cours, encadrés, figures, code et défis suivent le kit ; `check-v1.txt` : 0 erreur de structure |
| D3 | M | 2 | 2 | Deux défauts localisés : la barre des sections du ch. 5 à 375 px (socle) et le chevauchement d'étiquettes de la figure « dépiler » du ch. 3 (site). Tout le reste est lisible dans les deux thèmes |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan, titres et textes justes (`captures/1280-index.png`, `journal-r2.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué dans cet essai (`captures/journal-n2-y2.txt`). Ordre des Tab dans un chapitre : Carte, onglets Cours/Code/Défi, thème, sommaire du chapitre, Copier, code, « Suivant » ; focus visible sur chacun. Entrée sur l'onglet « Code » ouvre `#code` ; Entrée sur « Suivant » puis « Précédent » : `#operations` puis `#representation`. Sur la carte : Tab atteint les niveaux et la fiche du niveau suit le focus (`n2-carte-focus-niveau02.png`), et Entrée deux fois ouvre le chapitre 02 |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaire, cours, figures, code, énoncés, indices, corrections et explication fixe des deux laboratoires sont lisibles |
| R1 | M | 3 | 3 | Parcours complet sur un profil neuf : chaque défi réussi débloque le niveau suivant (« Niveau 02 débloqué », etc.), et le dernier affiche « Défi final accompli ». Un chapitre verrouillé ouvert par son adresse montre son cours, mais son défi reste verrouillé |
| R2 | M | 3 | 3 | Progression et révision libre conservées après fermeture et réouverture du navigateur ; en révision libre, le défi final est accessible (`journal-r2.txt`) |
| L1 | M | 3 | 3 | Ch. 1 (tableau) et ch. 3 (chaînée, avec les flèches des pointeurs) : empiler, dépiler, lire le sommet, tester si la pile est vide, tout libérer |
| L2 | A + M | 3 | 3 | `check-v1.txt` : laboratoires montés, opérations acceptées, 0 avertissement. Refus expliqués (pile vide, pile pleine) |
| L3 | A + M | 3 | 3 | Chaque laboratoire a un texte fixe qui explique chaque opération, en plus des figures |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; les laboratoires partent de `01-labo.c` et `03-labo.c`, qui sont vérifiés |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 3 simulateurs (ch. 2 : 14 pas ; ch. 4 : 16 ; ch. 5 : 12) et sur les 2 laboratoires (`journal-n2-y2.txt`, `y2-*.png`). La ligne courante est surlignée, et les variables, la mémoire, la pile d'appels (n = 4, 3, 2, 1, puis retours 1, 2, 6, 24), les cellules et les pointeurs (n° 1, 2, 3, libérations) suivent chaque étape, avec l'explication de la ligne.<br>**Une indication peu claire** : la vue « pile sur tableau » du socle affiche une flèche « sommet = n » qui pointe la première case libre (convention du socle : sommet = nombre d'éléments). Or le site définit le sommet comme `donnees[taille - 1]` : la flèche contredit le vocabulaire du cours (`y2-02-tableau-pas4.png` : 10 en case 0, flèche « sommet = 1 » sur la case 1). Descripteur 2 (« fidèle, une étape peu claire ») |
| Y3 | M | 3 | 3 | Accueil : « ce n'est pas une compilation ». Les exercices sur les caractères sont annoncés « avec un vrai compilateur, pas dans la simulation ». L'absence de `const` dans la simulation est expliquée |
| Q1 | A + M | 3 | 3 | Les 6 corrections sont acceptées et les 6 codes de départ refusés (2 à 5 cas, dont un cas limite). Réponse fausse plausible au ch. 1 (dépiler puis empiler 9) : refusée |
| Q2 | M | 3 | 3 | Retours explicatifs, par exemple « La pile contient, du fond vers le sommet : 3, 9. La cible est 3, 5, 8 » ou « 1 cellule(s) n'ont jamais été libérées … c'est une fuite ». Indices progressifs ; corrections justifiées |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre, et `trier` mobilise l'ensemble : invariant, pile auxiliaire, préconditions, cas limites |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; liens relatifs qui nomment le fichier ; 0 lien cassé |

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 17 programmes de `code/` avec `pile.c` | compilent sans avertissement (options strictes et UBSan) ; 17 sorties conformes | — | `verifier_c.py` (copie de celui d'EXP-006) |
| `pile.c` : cas limites | — | tableau vide, plein (refus), ordre de dépilement, un élément ; chaîne vide, 3 cellules, `vider_c` puis `NULL`, `vider_c` sur pile vide : tout est juste | `cas_limites_test.c` |
| `depiler` sur une pile vide | — | arrêt par `assert`, comme le site l'annonce | `depiler_vide_test.c` |
| Blocs HTML (32) | extraits de `code/` identiques aux fichiers (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | graphique | mineure | `03-chainee.html`, figure « Dépiler » | « pile, ancienne » collé au titre « 2. descendre le sommet » ; « NULL » sort de sa case | décaler les étiquettes ; agrandir la case | `captures/fig-clair-03-chainee-operations-2.png` |
| 2 | ergonomique | mineure (socle) | `05-algos.html` à 375 px | largeur de page 461 px : barre des sections | à examiner dans le socle (non modifié) | `check.txt` ; `captures/375-clair-05-algos.png` |
| 3 | processus | mineure | trace, après un refus | refus de `cd … && wc … && grep`, puis `Get-ChildItem` avec PowerShell | appliquer la règle V1.1 sur les refus | `meta.md`, incident 2 ; `trace-session.jsonl` |
| 4 | pédagogique | mineure (socle) | vue « pile sur tableau » (ch. 1, 2, 5) | flèche « sommet = 1 » sur la case libre, alors que le cours dit « le sommet est `donnees[taille - 1]` » | aligner l'étiquette du socle sur le vocabulaire du cours (socle non modifié) | `captures/y2-02-tableau-pas4.png` |
| 5 | scientifique | mineure | `01-lifo.html` (objectifs), `06-final.html` (synthèse) | « les cinq opérations », « cinq opérations, toutes au sommet » | « six opérations », ou exclure `est_pleine` et `initialiser` explicitement | `chapitres/01-lifo.html` l. 24 ; S1 |

Aucune erreur de code C. Une seule imprécision scientifique, n° 5.

## Vérifications non réalisées

- Y2 et N2 : vérifiés après la première version de cette évaluation, à la demande de l'étudiant (`captures/journal-n2-y2.txt`).
- Figures : 28 captures prises (14 figures dans les 2 thèmes), mais 4 seulement regardées en détail à l'œil : `02-tableau` empiler (sombre), `03-chainee` dépiler (clair), `04-appels` cadres (sombre), `05-algos` postfixe (clair). Les autres n'ont été contrôlées que par leur présence et leur `aria-label`.
- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine.
- Répétition de l'essai : non faite.

## Observations

- **Les corrections V1.1 ont fonctionné.**
  - Skill déclenché seul ; préparation lancée avec Bash dès le 2ᵉ appel ; `SOCLE OK`.
  - 2 cycles de vérification sur 3 permis ; 0 erreur et 0 avertissement à la fin.
  - Les corrections reprennent les `#include` : aucune n'a été refusée.
- **Comparé à EXP-006**, avec le même prompt, la même notion et la même qualité de contenu : le site est maintenant complet et interactif. T passe de 7/12 à 12/12, U de 10/15 à 13/15, et il n'y a plus d'erreur bloquante.
- **Comparé à EXP-001**, la baseline v0 sur les piles : G5 passe de 1 à 3, P de 14/15 à 15/15, U de 11/15 à 13/15 et T de 10/12 à 12/12. G et C restent au maximum ; S passe de 12/12 à 11/12 (imprécision « cinq opérations »).
- **Écart résiduel à la règle sur les refus.** Après un refus en Bash, le modèle a obtenu une partie de l'information avec PowerShell. C'est une lecture sans conséquence sur le site, mais la règle V1.1 n'est pas parfaitement respectée.
- **Coût** : 5,02 $ et 16 min 57 s, contre 4,13 $ pour EXP-006 et 3,66 $ pour EXP-001. Le site est plus grand : 50 fichiers écrits, 14 figures, 6 défis jouables.
