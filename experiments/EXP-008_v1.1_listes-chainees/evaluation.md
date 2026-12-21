# Évaluation — EXP-008

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude, en appliquant strictement les grilles comme pour EXP-007. **Décision de l'étudiant (21/12/2026)** : toutes les notes proposées sont retenues, notamment U2 = 1, D3 = 1 et Y2 = 2.

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du skill.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : du tableau à la cellule, puis parcours, insertion, suppression et libération, variantes, synthèse. Chaque chapitre s'appuie sur le précédent et y renvoie (ex. ch. 2 : « comme au chapitre 3 » ; ch. 3 : « Le chapitre 5 montre comment un pointeur vers la dernière cellule… ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 13 SVG `role="img"`, de 1 à 4 par chapitre. Ils accompagnent chaque opération clé : décalage dans un tableau, liste en mémoire, curseur, insertion en tête (3 temps), double pointeur, suppression au milieu (3 temps), double chaînage, liste circulaire, inversion. Ils sont justes et lisibles dans les deux thèmes (`captures/fig-*.png`, les 13 regardées). Défauts de dessin, comptés en D3 et au registre (n° 2) : pointes de flèche sur « liste » ou « NULL », courbe sur les étiquettes « valeur suivant » au ch. 1 |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « lire la suite AVANT free », « 1. accrocher l'ancienne tête derrière c », « oublier « liste = » perdrait la cellule », « on cherche la cellule qui PRÉCÈDE », « la tête change : cas à part » |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 6 exercices et 6 défis gradués : intercaler (ordre des affectations), lecture de liens, occurrences, somme, deux insertions, ajout en queue, boucle `free` fautive, suppression de toutes les occurrences, `retirer_d`, coût avec pointeur de queue, insertion triée, inversion en place. Corrections détaillées avec cas limites, coûts et un invariant ; indices progressifs (jusqu'à 3) |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 32 blocs, tous `language-c`, 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 16 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 16 sorties sur 16 conformes au `.attendu`. Les sorties annoncées dans le texte sont conformes : 3, 5, 8 ; 3 -> 4 -> 5 -> 8 ; 1 3 2 ; 0 puis 3 -> 5 -> 8 puis 3 3 ; 3 et 0 ; 2 -> 4 -> 6 -> 9 ; 1 -> 4 ; 2 -> 5 -> 5 -> 7 -> 9 ; 4 -> 3 -> 2 -> 1 |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Cas testés par GCC : liste vide, une cellule, tête, queue, valeur absente, occurrences consécutives (`supprimer_tous` : 3 -> 3 -> 1 -> 3 -> 4), liste double réduite à une cellule puis vide.<br>Ajout : `cas_limites_test.c` sur `liste.c` (liste vide pour chaque fonction, `liberer` sur liste vide, suppression de l'unique cellule, de la tête, de la queue, d'une valeur absente) : tout est juste.<br>Pas de détection de fuite côté GCC ; la simulation, elle, les détecte |
| C4 | M | 3 | 3 | proposée par Claude | Complexités vérifiées : O(1) en tête, O(n) en queue et pour la recherche (meilleur cas O(1)), O(n²) pour n insertions en queue, O(1) avec pointeur de queue sauf la suppression en queue, O(1) pour `retirer_d`, O(1) amorti pour le tableau dynamique, O(n) en temps et O(1) en mémoire pour l'inversion, pile d'appels en O(n) pour la version récursive |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes et précises : cellule (nœud, maillon), tête, queue, liste vide (`NULL`), curseur, définition récursive, invariants d'une liste bien formée, fuite, utilisation après libération, double libération, pointeur pendant, sentinelle, liste circulaire. Aucune imprécision relevée |
| S2 | M | 3 | 3 | proposée par Claude | Complexités justifiées : travail constant par tour et visite unique, meilleur et pire cas de la recherche, somme 1 + 2 + … + n, amortissement par doublement, effet des caches, dichotomie impossible sans accès direct |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : cellule, tête, queue, curseur, `prec`, `suivant`, précédente ; les deux conventions (`Cellule **` ou tête renvoyée) sont nommées et comparées |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : ch. 1 (ordre des deux affectations ; 1 3 2), ch. 2 (occurrences ; somme), ch. 3 (2 en tête, 9 en queue ; `ajouter_queue`), ch. 4 (boucle `free` ; `supprimer_tous` sans avancer `prec`), ch. 5 (`retirer_d` ; réponse c), ch. 6 (`inserer_trie` ; `inverser` avec invariant). Toutes justes ; programmes de test conformes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis sur l'accueil et au ch. 1 (struct, typedef, pointeurs, `->`, `malloc`/`free`, O(n)) ; objectifs formulés avec des verbes d'action dans chaque chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Chasse au trésor, avec ses limites signalées (« L'analogie cesse d'être valable dès qu'un lieu disparaît » : une adresse libérée ne prévient pas) |
| P3 | M | 3 | 3 | proposée par Claude | Progression : coût du tableau, puis cellule, puis lecture des liens, puis parcours, puis insertion et double pointeur, puis suppression et mémoire, puis variantes et choix, puis inversion en place |
| P4 | M | 3 | 3 | proposée par Claude | Sept encadrés « Erreur fréquente », reliés au code : `suivant` non initialisé, `p->suivant != NULL` pour un parcours complet, tête avancée dans `main`, ordre des affectations, résultat de `ajouter_tete` ignoré, lecture après `free`, `queue` non tenue à jour. S'y ajoutent un tableau fuite / utilisation après libération / double libération (ch. 4) et l'exercice « trouver le bug » |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2. Les notions avancées (caches, amortissement, sentinelle) sont présentées comme des repères de choix, sans détour |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets Cours/Laboratoire/Code/Défi, barre de progression, retour à la carte (`captures/1280-*.png`) |
| U2 | M | 1 | 1 | proposée par Claude | À 375 px, 7 sections sur 28, dans 4 chapitres sur 6, élargissent la page : ch. 2 `#recursif` (379 px), ch. 4 `#tete` (399) et `#liberer` (572), ch. 5 `#doublement` (379), `#circulaire` (392) et `#comparaison` (589), ch. 6 `#synthese` (427) (`captures/journal-u2-375.txt`, `captures/u2-375-*.png`). Le bout des lignes est coupé : il faut faire défiler la page horizontalement pour les lire. Causes : longs `<code>` dans le texte, que le socle rend insécables (`.lx-article p > code { white-space: nowrap; }`), et deux tableaux larges, que le socle ne met pas en forme (le skill les réserve « aux comparaisons courtes »). Descripteur 1, « défilement horizontal gênant », comme EXP-002 (registre n° 1) |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes du socle, validés à l'étape 7, clair et sombre, regardés sur 12 pages et 26 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (ch. 3 et 4, accueil) : sections visibles (6 sur 6), figures affichées (4 sur 4, 3 sur 3), corrections en `<details>`, explication fixe des laboratoires, sommaire de l'accueil (6 liens). Perdus : sommaire et onglets du chapitre, coloration du code, activités (qui ont un équivalent textuel) (`captures/sansjs-*.png`). Application stricte : « accessible, mise en forme dégradée » = 2, comme EXP-007 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 13 figures ont `role="img"` et un `aria-label` descriptif (ex. « Parcours de la liste 3, 5, 8 en quatre temps : le curseur p désigne d'abord la cellule 3… ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 120 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours complet, le pas à pas et les laboratoires (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 12/15, T 12/12. Erreurs bloquantes : 0.

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v1.1`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 3 | 3 | Cours, encadrés, figures, code, laboratoires et défis suivent le kit ; `check-v1.txt` : 0 erreur de structure. Les deux `<table>` sont permis par le skill ; ils n'ont pas de style propre dans le socle (`captures/1280-clair-05-tableau.png`) |
| D3 | M | 1 | 1 | Débordements à plusieurs endroits à 375 px (7 sections, voir U2) ; pointes de flèche sur des étiquettes dans 4 figures. Tout est lisible à 1280 px dans les deux thèmes. Descripteur 1 : « débordements … à plusieurs endroits » |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan, titres et textes justes (`captures/1280-index.png`, `journal-parcours.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 3 (`captures/journal-r2.txt`) : Tab passe par Carte, onglets Cours/Laboratoire/Code/Défi, thème, sommaire du chapitre (3 sections, puis Manipuler, Modifier le code, Défi), « Suivant » ; focus visible sur chacun. Entrée sur « Suivant » : `#tete` → `#double`. La carte (même socle qu'EXP-007) n'a pas été rejouée au clavier |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaire de l'accueil, cours, figures, code, énoncés, indices, corrections et explication fixe des deux laboratoires sont lisibles |
| R1 | M | 3 | 3 | Parcours complet sur un profil neuf (`journal-parcours.txt`) : la carte passe de « 01 en cours, 02 à 06 verrouillés » à « 01 à 06 terminés », un niveau par défi réussi (« Niveau 02 débloqué », etc.), et le dernier affiche « Défi final accompli ». Un chapitre verrouillé ouvert par son adresse montre son cours, mais son défi reste verrouillé (`r1-ch2-verrouille-defi.png`) |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture du navigateur (6 niveaux terminés) ; en révision libre, tous les défis sont accessibles |
| L1 | M | 3 | 3 | Ch. 3 : insérer en tête, en queue, en tête pas à pas, afficher. Ch. 4 : supprimer la tête, supprimer une valeur, insérer, tout libérer, avec le compteur « Cellules encore allouées » (`journal-labo.txt`) |
| L2 | A + M | 3 | 3 | `check-v1.txt` : laboratoires montés, 0 avertissement. Toutes les opérations marchent ; refus expliqué sur la liste vide (« rien à supprimer, la fonction renvoie false ») |
| L3 | A + M | 3 | 3 | Chaque laboratoire a une section fixe « Ce que fait chaque opération », en plus des figures du cours |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; les laboratoires partent de `03-labo.c` et `04-labo.c`, qui sont vérifiés |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 4 simulateurs (ch. 1 : 12 pas ; ch. 2 : 14 ; ch. 3 : 12 ; ch. 4 : 16) et sur le rejeu du défi du ch. 1 (`journal-r2.txt`, `y2-*.png`, `r-ch1-rejeu-etape.png`). La ligne courante est surlignée ; cellules, champs, flèches, variables, cadres d'appel et libérations suivent chaque étape, avec l'explication de la ligne.<br>**Une indication peu claire** (socle) : après un `free`, la table des variables affiche « → (perdu) » pour un pointeur qui désigne la cellule libérée (`liste` de `main` pendant `vider`, `x`, `y`, `z` à la fin du défi), alors que la vue dit « mémoire libérée » et que le cours appelle cela un **pointeur pendant** ; « perdu » désigne, dans le cours, une cellule inaccessible (fuite). Descripteur 2 (« fidèle, une étape peu claire ») |
| Y3 | M | 3 | 3 | Accueil : « une simulation d'un petit sous-ensemble du C, qui n'est pas une exécution réelle ». Bandeau « Simulation pédagogique » sur chaque simulateur. `05-double.c` : « n'est pas simulé dans le site : la simulation ne connaît que les listes simplement chaînées » |
| Q1 | A + M | 3 | 3 | Les 4 corrections de code sont acceptées et les 4 codes de départ refusés (3 ou 4 cas, dont la liste vide). Défis-questions : réponses fausses plausibles refusées (ch. 1 « 1 2 3 », ch. 5 « a »), bonnes réponses acceptées (`r-*.png`). Le défi final refuse aussi toute nouvelle allocation |
| Q2 | M | 3 | 3 | Retours explicatifs, par exemple « Essai liste vide : attendu 7 -> NULL, obtenu NULL. Si la liste est vide, il n'y a pas de dernière cellule… » ou « Vous avez suivi l'ordre des déclarations (x, y, z)… ». Indices progressifs ; corrections justifiées |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; l'inversion en place mobilise curseurs, ordre des affectations et cas limites |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; liens relatifs qui nomment le fichier ; 0 lien cassé |

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 16 programmes de `code/` avec `liste.c` | compilent sans avertissement (options strictes et UBSan) ; 16 sorties conformes | — | `verifier_c.py` (copie de celui d'EXP-006, `pile.c` remplacé par `liste.c`, test `depiler_vide` retiré) |
| `liste.c` : cas limites | — | liste vide pour chaque fonction, `liberer` sur liste vide, unique cellule, tête, queue, valeur absente : tout est juste | `cas_limites_test.c` |
| Blocs HTML (32) | extraits de `code/` identiques aux fichiers (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | ergonomique | moyenne (site + limite du socle) | 7 sections à 375 px (ch. 2, 4, 5, 6) | page large de 379 à 589 px ; ex. `free(*liste); *liste = (*liste)->suivant;`, tableau comparatif à 5 colonnes | couper les longs `<code>` ou les mettre en bloc ; tableau plus étroit. Dans le socle (non modifié) : `nowrap` des `<code>` en ligne, pas de conteneur défilant pour les tableaux | `captures/journal-u2-375.txt` ; `u2-375-*.png` |
| 2 | graphique | mineure | figures `01-cellule` (définition), `03-insertion` (tête), `05-variantes` (circulaire), `06-final` (inversion) | pointe de flèche sur le « e » de « liste » ou sur « NULL » ; courbe qui croise « valeur suivant » | décaler les points de départ des flèches | `captures/fig-clair-*.png` |
| 3 | pédagogique | mineure (socle) | table des variables du simulateur | « → (perdu) » pour un pointeur pendant ; « malloc réserve un Cellule », « la mémoire du Cellule n° 3 » | « → (libérée) » ; accorder le nom du type | `captures/journal-r2.txt` (ch. 4, pas 10) ; `r-ch1-reussite.png` |
| 4 | processus | mineure | trace, après les refus 1 à 3 | refus de `cd … && wc`, `grep \| sort`, `cd … && sed -i`, puis `wc` seul, `Glob`/`Grep`/`Read` et `Edit` | appliquer la règle V1.1 sur les refus | `meta.md`, incident 2 ; `trace-session.jsonl` |

Aucune erreur de code C ni aucune erreur scientifique relevée.

Les défauts n° 1 à 4 sont conservés comme entrées pour la prochaine version du skill (décision de l'étudiant du 21/12/2026).

## Vérifications non réalisées

- Carte au clavier : non rejouée (même socle qu'EXP-007, où elle a été vérifiée).
- Thème sombre à 375 px et sans JavaScript : vus par captures seulement sur les pages, pas section par section.
- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine.
- Répétition de l'essai : non faite.
- `journal-navigateur.txt` : la partie « parcours » de ce premier script ne savait pas répondre aux défis à boutons radio (ch. 1 et 5) ; elle est remplacée par `journal-r2.txt` et `journal-parcours.txt`.

## Observations

- **Les corrections V1.1 tiennent sur une deuxième notion.**
  - Skill déclenché seul ; préparation lancée avec Bash dès le 2ᵉ appel ; `SOCLE OK`.
  - 1 seul cycle de vérification : 0 erreur et 0 avertissement dès le premier passage.
  - Aucun PowerShell. Les refus ont été suivis d'autres formes avec les outils dédiés (registre n° 4).
- **Comparé à EXP-002**, la baseline v0 sur les listes chaînées, avec le même prompt : G5 passe de 2 à 3 (plus de Python), P de 14/15 à 15/15, U de 9/15 à 12/15 ; S et T restent à 12/12. U2 reste à 1 : le défilement horizontal à 375 px, déjà relevé en v0, revient ici par d'autres causes.
- **Comparé à EXP-007** (piles, V1.1) : S 12/12 contre 11/12, U 12/15 contre 13/15 (U2 = 1 contre 2).
- **Coût** : 3,94 $ et 12 min 36 s, contre 5,02 $ et 16 min 57 s pour EXP-007.
