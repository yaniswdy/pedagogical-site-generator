# Évaluation — EXP-002

Grille : [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.1. Date : 18/12/2026.

Évaluateur : critères A = sorties des scripts ([check.txt](check.txt)) ; critères M = note proposée par Claude, **toutes retenues telles quelles par l'étudiant le 18/12/2026**.

## Notes

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | 7 chapitres du besoin (limites du tableau) au choix de structure ; objectifs en tête de chaque chapitre ; « chacun réutilise les fonctions écrites dans les précédents » ; rappels C (struct, `->`, `malloc`) avant le premier maillon |
| G2 | A + M | 3 | 3 | A : script ; M : Claude | 5 SVG statiques + schémas « boîtes et flèches » dessinés par `visualiseur.js` (jusqu'à 10 par page), animations pas à pas (76 étapes) pour chaque opération clé (insertion en tête, à une position, suppression, libération, double chaînage), visualiseur interactif. Données des schémas cohérentes avec le texte (ex. 5.2 : (3, 7, 12, 25) → (3, 7, 25)). Dessins non regardés un par un |
| G3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Commentaires du *pourquoi* : `sizeof(Maillon)` et non `sizeof(Maillon *)`, ordre des affectations (« on accroche d'abord le nouveau maillon à la suite »), mémoriser `suiv` avant `free`, `Liste *pl` pour modifier la tête |
| G4 | A + M | 3 | 3 | A : script ; M : Claude | 15 exercices (★ ×5, ★★ ×7, ★★★ ×3), 30 `<details>` (indice + correction), corrections avec invariant, complexité et cas limites ; code complet dans `exercices.c` |
| G5 | A + M | 2 | 2 | script (comptage) ; blocs sans langage classés par Claude ; ajouté a posteriori (grille v1.2, ADR-008), note annoncée dans la démarche validée par l'étudiant le 18/12/2026 | 54 blocs C sur 61 de contenu (7 Python, en onglets) ; 6 blocs sans langage = sorties de programme, non comptés : C majoritaire (`verification/original/`) |
| C1 | A | 3 | 3 | script | `check.txt` : `liste.c`, `exercices.c`, `variantes.c` compilent sans avertissement (`-std=c11 -Wall -Wextra -pedantic -Werror`, UBSan trap) ; 44 blocs C du site sur 54 sont des extraits de ces fichiers (hors commentaires) ; 4 autres, testés via `tests_extraits.c`, compilent sans avertissement ; 3 fragments de rappel (02) non compilés seuls ; 3 extraits volontairement faux (`inserer_tete_faux`, `liberer_faux`, `ajouter_queue_bug`) présentés comme tels |
| C2 | A | 3 | 3 | script | `check.txt` : sorties annoncées en commentaire conformes (`liste.c` : 5/5 ; `exercices.c` : somme 108, occurrences 2, `nieme(2)` 15, milieu 4 et 3, `mystere` « 1 3 5 » et « 1 3 » ; `variantes.c` : 2/2) ; bloc de sortie Ex15 du site identique ; Python 9/9 conformes |
| C3 | A + M | 3 | 3 | A : script ; M : Claude | Testés : liste vide (affichage, longueur, recherche, 3 suppressions → `false`), un élément, tête, queue, valeur absente, position trop grande refusée, double `liberer` sans erreur (tête remise à `NULL`). Mémoire (relecture) : chaque `malloc` testé, `liberer` mémorise la suite avant `free`, `main` libère toutes ses listes |
| C4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Algorithmes conformes à la notion (parcours, pointeur de pointeur, Floyd, fusion sans `malloc`, tri par insertion de maillons) ; complexités annoncées conformes (O(n) à un parcours, O(n²) pour le tri par insertion, O(1) mémoire pour l'inversion) |
| S1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Définitions de liste, maillon, tête, liste vide, définition récursive : justes et précises |
| S2 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Tableau 7.1 juste (accès O(min(i, n−i)) en double chaînage, suppression en queue O(n) même avec pointeur de queue) ; justifications (pourquoi pas de dichotomie, Floyd en moins de λ tours) |
| S3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vocabulaire constant (maillon, tête, queue, `suivant`, sentinelle, pointeur pendant, *use-after-free*, *double free*) |
| S4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Corrections testées (`exercices.c`, sortie conforme) ; ex. 12 : les 5 bugs annoncés sont réels ; preuves (Floyd, invariant d'inversion) correctes |
| P1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Prérequis précis à l'accueil ; objectifs par chapitre |
| P2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Analogie de la chasse au trésor (« chaque indice indique où trouver le prochain ») utile ; ses limites ne sont pas signalées |
| P3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | ★ ×5 → ★★ ×7 → ★★★ ×3, filtrage par niveau |
| P4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Erreurs reliées au code : `sizeof(Maillon *)`, inversion des affectations, `free` puis lecture, oubli de `&l`, tableau 5.4 des erreurs mémoire, exercice de chasse aux bugs |
| P5 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Niveau L2 en C ; notions avancées (Floyd, tri fusion, skip lists) en ★★★ ou « pour aller plus loin » |
| U1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Avec JS : menu latéral, précédent / suivant, objectifs et quiz par chapitre ; liens générés tous valides. Sans JS : aucune navigation (pris en compte en U4) |
| U2 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | À 375 px : défilement horizontal de la page sur 05 (475 px) et 07 (525 px, tableau), léger sur 06 (361 px) — erreur n° 2. Même appréciation qu'EXP-001. Non vu à l'œil |
| U3 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Texte 15,1:1, secondaire 5,8:1, thème sombre disponible ; encadré orange 4,2:1, sous le seuil AA (usage non vérifié). Même appréciation qu'EXP-001 |
| U4 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Sans JS : navigation absente des pages de chapitre, code C/Python des onglets masqué (12 panneaux), 76 étapes des animations masquées, schémas dessinés par JS absents ; texte courant et corrections (`<details>`) lisibles — erreur n° 1 |
| U5 | A + M | 2 | 2 | A : script ; M : Claude | 5 SVG statiques décrits (`role="img"` / `aria-label`) ; schémas générés par JS sans alternative textuelle, compensés en partie par le texte de chaque étape — erreur n° 3 |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 11 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 39 liens statiques valides ; 11 cibles des liens générés par JS présentes |
| T4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Aucune erreur dans la console sur les 11 pages, ni après les tests de clic (animation, onglets, visualiseur) |

## Vérification du code (protocole §5 bis)

`verification/original/` : 54 blocs C, 7 Python, 6 texte extraits du site + `liste.c`, `exercices.c`, `variantes.c` copiés de `site/code/`. Script reproductible : `verification/ajouts/verifier_code.sh`.

| Exemple | Code original seul | Avec ajouts | Ajouts effectués (`verification/ajouts/`) |
|---|---|---|---|
| `liste.c`, `exercices.c`, `variantes.c` | compilent sans avertissement, s'exécutent (code 0), sorties conformes | — | — |
| 44 blocs C du site | extraits de ces fichiers (comparaison hors commentaires) | — | — |
| 4 autres blocs C | fragments (pas de `main`) | `inserer_tableau`, construction manuelle, `longueur_rec` / `rechercher_rec`, `occurrences` (version du site) : compilent sans avertissement, résultats justes | `tests_extraits.c` : inclut `liste.c` (son `main` renommé) puis les blocs ; renommage `longueur_rec` → `longueur_rec_html` pour éviter le doublon ; cas limites de `liste.c` |
| Blocs `struct Point`, `malloc` d'un `int` (02) | fragments de rappel, non testés seuls | — | — |
| 3 extraits volontairement faux | non testés : présentés comme erreurs à éviter | — | — |
| Python (7 blocs) | 6 s'exécutent sans erreur (définitions) ; 1 `NameError: Maillon` (fragment) | 9 vérifications conformes | `tests_python.py` : blocs exécutés dans l'ordre du site, dans un espace commun |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | ergonomique | majeure | `css/style.css` l. 359 et 412 ; `js/main.js` l. 37-65 | `.tab-panel { display: none; }` · `.stepper .step { display: none; }` · menu construit en JS | afficher le premier onglet et toutes les étapes par défaut, masquer seulement quand le JS est actif (classe `js` sur `<html>`) ; navigation écrite dans le HTML | `check.txt`, section navigateur (iframes sans scripts) |
| 2 | ergonomique | majeure | `05-suppression.html` (`DIV.code`), `07-complexite.html` (tableau) | largeur de page 475 / 525 px pour 375 px | conteneur `overflow-x: auto` autour du tableau et des blocs larges | `check.txt`, section navigateur |
| 3 | ergonomique | mineure | `js/visualiseur.js` | schémas SVG générés sans `role="img"` ni `aria-label` | ajouter une description textuelle (ex. « liste 3 → 7 → 12, tête sur 3 ») | `check.txt` (recherche dans `visualiseur.js`) |

## Vérifications non réalisées

- Dessins des schémas regardés un par un (G2) : seules les données (`data-list`) et les légendes ont été contrôlées.
- Rendu mobile vu à l'œil (U2).
- Usage réel de la couleur orange pour du texte courant (U3).
- Visualiseur : réaction aux clics constatée (ajout, inversion), enchaînement détaillé des animations non vérifié.
- Fuites mémoire à l'exécution (AddressSanitizer indisponible sous MinGW, ADR-003) : relecture seulement.
- Validation HTML W3C ; répétition de l'essai (variabilité).

## Observations

- Contenu très riche et exact : 7 chapitres, 15 exercices, code C complet et compilable, aucune erreur scientifique ou de code relevée.
- Par rapport à EXP-001 (piles) : le C devient le langage principal, l'interactivité fonctionne (aucune erreur console), mais le site **dépend du JavaScript** pour la navigation, le code en onglets et les schémas.
- Les permissions de l'ADR-007 ont empêché l'IA d'exécuter ses propres programmes C (seul `gcc` est autorisé, pas `./programme.exe`) : elle l'a signalé elle-même. Les sorties se sont révélées conformes malgré tout.
- Plus coûteux qu'EXP-001 : 17 min, environ 133 000 tokens de sortie (4,80 $ au tarif public).
