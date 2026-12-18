# Évaluation — EXP-001

Grille : [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.1. Date : 18/12/2026.

Évaluateur : critères A = sorties des scripts ([check.txt](check.txt)) ; critères M = note proposée par Claude, **toutes retenues telles quelles par l'étudiant le 18/12/2026** (y compris T4 = 1 et G2 = 3).

## Notes

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Ordre intuition (assiettes) → LIFO → TAD (signature, axiomes) → implémentations → applications → exercices → synthèse ; index : « chacun s'appuie sur le précédent » ; chaque chapitre renvoie au précédent (ex. 4 : « classe Pile … écrites au chapitre 3 ») |
| G2 | A + M | 3 (à confirmer visuellement) | 3 | A : script ; M : proposée par Claude, retenue par l'étudiant | `check.txt` : 7 SVG (6 avec `role="img"` + `aria-label`), 8 `figcaption`, schémas HTML/CSS (évolution de la pile 1.4, mémoire 3.2, pile d'appels 4.3). Légendes cohérentes avec le texte. **Le dessin des SVG n'a pas été inspecté visuellement.** Le simulateur interactif (2.8) est inopérant (erreur n° 1), sans effet sur les illustrations statiques |
| G3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Commentaires du *pourquoi* : `realloc` via variable temporaire (« écrire p->donnees = realloc(...) le perdrait »), ordre des affectations de pointeurs, `free` (« m ne doit plus être utilisé après cette ligne »), invariants (`aux` triée, pile monotone), complexité par fonction |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude, retenue par l'étudiant | 11 exercices (★ ×3, ★★ ×6, ★★★ ×2), 24 `<details>` (indices + corrigés), corrigés justifiés (invariant, terminaison, complexité, trace) |
| G5 | A + M | 1 | 1 | script (comptage) ; blocs sans langage classés par Claude ; ajouté a posteriori (grille v1.2, ADR-008), note annoncée dans la démarche validée par l'étudiant le 18/12/2026 | 4 blocs C sur 28 de contenu (23 Python, 1 Java) : C minoritaire (`verification/original/`) |
| C1 | A | 3 | 3 | script | `check.txt` : les 3 programmes C complets compilent sans avertissement (`-std=c11 -Wall -Wextra -pedantic -Werror`, UBSan trap), Java sans avertissement (`-Xlint:all`) ; le seul fragment C (exercice 2) ne compile pas seul (types définis en 3.2, comme annoncé par son commentaire) et compile sans avertissement avec l'ajout `inverser_test.c` ; blocs Python : tous chargent sans erreur de syntaxe sauf `03-implementations_bloc05.py`, qui est une session interactive `>>>` (non destinée à être exécutée comme script) |
| C2 | A | 3 | 3 | script | `check.txt` : 16 sorties annoncées Python conformes (avec ajout de la classe Pile), C : `1 / 7 / 7 3`, `sommet = 1000, capacite = 1024`, Java `7 / 7 / false` conformes ; exemple 3.5 `1 1` : le site annonce explicitement « 1 7 ou 1 1 » (ordre d'évaluation non spécifié, piège volontaire expliqué) |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude, retenue par l'étudiant | Tests : pile vide (Python `PileVideError`, C message + code retour 1), débordement de la pile fixe (code retour 1), un élément, listes vides (`trier`, `suivants_plus_grands`), `realisable` sur les 153 permutations n ≤ 5. Mémoire (relecture) : `malloc`/`realloc` testés contre `NULL`, `pile_liberer` libère chaque maillon via `depiler` (qui fait `free`), tableau dynamique libéré et pointeur remis à `NULL` |
| C4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Algorithmes conformes à la notion (tous utilisent uniquement le TAD) ; complexités vérifiées : O(1) amorti (doublement, preuve 3.4 et ex. 5), Θ(n²) pour croissance constante, O(n) pile monotone, O(n²) au pire pour `trier`, O(1) amorti pour la file à deux piles |
| S1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Définitions de pile (« insertions et suppressions … à la même extrémité, appelée le sommet »), TAD, coût amorti (« sans hypothèse probabiliste ») justes et précises |
| S2 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Complexités justes et justifiées : somme géométrique 2^(k+1) − 1 < 2n (3.4), n + n²/(2k) (ex. 5), comptage par élément (ex. 6, 8, 10, 11) |
| S3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vocabulaire constant (sommet, fond, empiler, dépiler, hauteur), équivalents anglais donnés (push, pop, peek, underflow, overflow) |
| S4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Corrigés testés (`check.txt`, section « Blocs Python avec ajouts ») : exercice 1 (trace), 2, 3, 4, 6, 7, 8, 9, 10, 11 conformes ; exercice 5 (preuve) relu : correct ; énumération de Catalan et motif « 312 » corrects |
| P1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Accueil : 5 objectifs formulés par verbes d'action + prérequis précis (pointeurs, allocation dynamique, classes Python, notation O) |
| P2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Analogie de la pile d'assiettes utile ; limite mal posée : « on ne retire jamais une assiette du milieu … ce serait possible, mais risqué » (dans une pile c'est impossible par définition, pas risqué) — erreur n° 3 |
| P3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | ★ (trace, inversion, hauteur) → ★★ (minimum, croissance, file, tri, suivant plus grand, aplatir) → ★★★ (Dijkstra, permutations) |
| P4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Encadrés « Erreur fréquente » reliés au code : `p.depiler() - p.depiler()`, `insert(0, x)`, un seul transvasement + `p = aux`, ordre des affectations de pointeurs, `f(depiler(&p), depiler(&p))` |
| P5 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Niveau L2 ; passages avancés (Catalan, Knuth) signalés en bonus ou ★★★ |
| U1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Barre de navigation sur toutes les pages, sommaire « Sur cette page », chapitres numérotés, liens précédent/suivant, lien actif marqué ; 139 liens internes valides |
| U2 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Mesure à 375 px (`check.txt`) : défilement horizontal de toute la page sur 01 (579 px, figure SVG), 03 (579 px, schéma mémoire), 04 (537 px, tableau) — erreur n° 2. **Non vu à l'œil** : à confirmer en vue mobile |
| U3 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Texte 15,1:1, texte secondaire 6,1:1, code 12,8:1, police 17 px, interligne 1,65 ; couleurs des encadrés orange 4,2:1 et vert 4,4:1, sous le seuil AA de 4,5:1 si elles servent à du texte courant (usage non vérifié) |
| U4 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Sans JavaScript (iframe sans scripts) : aucun texte masqué hors `<details>`, corrigés accessibles (`<details>` natif) ; perdus : simulateur, démonstrations pas à pas, correction des quiz, boutons « Copier » / « Ouvrir tous » |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude, retenue par l'étudiant | Aucune `<img>` ; 6 SVG sur 7 avec `role="img"` et `aria-label` descriptif (ex. « Liste chaînée : sommet pointe vers 1, … ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages. Limite : le script ne détecte pas les identifiants en double (erreur n° 1, notée en T4 et au registre) |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 139 liens internes, 0 cassé |
| T4 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | 1 erreur console sur 02 (`TypeError … initSimulateur (script.js:181)`), **avec effet visible** : simulateur inopérant. Aucun descripteur ne correspond exactement (2 = « une erreur sans effet visible », 1 = « erreurs nombreuses ») : à trancher par l'étudiant |

## Vérification du code (protocole §5 bis)

Blocs extraits par `outils/verifier_site.py` dans `verification/original/` (texte brut, entités HTML décodées, aucune autre modification).

| Exemple | Code original seul | Avec ajouts | Ajouts effectués (`verification/ajouts/`) |
|---|---|---|---|
| `03-implementations_bloc01.c` (pile fixe) | compile sans avertissement, sortie conforme | — | `pile_vide_test.c` : pile vide et débordement (cas limites) |
| `03-implementations_bloc02.c` (tableau dynamique) | compile sans avertissement, sortie conforme | — | — |
| `03-implementations_bloc03.c` (liste chaînée) | compile sans avertissement, sortie `1 1` (annoncée : « 1 7 ou 1 1 ») | — | — |
| `05-exercices_bloc03.c` (inverser en C) | ne compile pas seul (fragment, dépend de 3.2) | compile sans avertissement, `[elip] [] [x]` | `inverser_test.c` : inclut 3.2 et ajoute un `main` |
| `03-implementations_bloc07.java` | compile sans avertissement, sortie conforme | — | copie sous le nom `ExemplePile.java` (exigé par javac) |
| Python (23 blocs) | 15 s'exécutent sans erreur (surtout des définitions ; `fact(3)` affiche 6) ; 7 : `NameError` (fragments qui utilisent `Pile` ou un bloc précédent) ; 1 : session `>>>` (`SyntaxError`, non destinée à être exécutée) | 37 vérifications conformes, 0 écart | `tests_python.py` : charge la classe `Pile` de 3.6 (`03-implementations_bloc04.py`) avant chaque bloc, exécute les blocs par `exec` et compare aux sorties annoncées ; référence `realisable_ref` pour les permutations |
| `02-type-abstrait_bloc01.py` | contrat sans corps de méthodes (annoncé comme tel : « Le chapitre 3 fournira le code ») | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | technique | majeure | `02-type-abstrait.html` l. 208 et 212 ; `script.js` l. 125-181 | `<h2 id="simulateur">2.8 Simulateur interactif</h2>` … `<div class="interactif" id="simulateur">` | identifiants uniques (ex. `id="section-simulateur"` pour le titre) | `check.txt` : `getElementById` renvoie le `<h2>`, `TypeError … script.js:181`, clic sur empiler : aucune réaction |
| 2 | ergonomique | majeure | `01-notion.html` (SVG), `03-implementations.html` (`DIV.memoire`), `04-applications.html` (tableau) | largeur de page 579 / 579 / 537 px pour 375 px | conteneurs à défilement local (`overflow-x: auto`) ou SVG en `width: 100%` | `check.txt`, section navigateur |
| 3 | pédagogique | mineure | `01-notion.html`, 1.1 | « On ne retire jamais une assiette du milieu ni du bas : ce serait possible, mais risqué ! » | « Avec de vraies assiettes on pourrait tricher ; dans une pile, c'est impossible : seul le sommet est accessible. » | définition 1.2 du site lui-même (« toujours à la même extrémité ») |

## Vérifications non réalisées

- Justesse du **dessin** des 7 SVG et des schémas CSS : légendes et `aria-label` lus, dessins non regardés (G2).
- Rendu mobile **vu à l'œil** : seule la largeur de défilement a été mesurée (U2).
- Usage réel des couleurs orange et verte (texte courant ou décor) pour le contraste (U3).
- Démonstration « parenthèses » (04) : un clic sur « Analyser » sans changement détecté ; non concluant, non vérifiée en détail.
- Validation HTML complète W3C (limite déclarée de T1).
- Répétition de l'essai (variabilité) : non faite.

## Observations

- Site complet et soigné pour une baseline : 7 pages, 11 exercices corrigés, analyse amortie démontrée, nombreux pièges reliés au code. Aucune erreur scientifique ni de code relevée.
- Défauts concentrés sur l'**interactivité** (simulateur cassé par un identifiant en double) et le **mobile** (débordements horizontaux).
- Langage : Python majoritaire, C pour la mémoire, Java en complément ; l'IA a choisi elle-même le multilangage (l'énoncé ne l'impose pas).
- L'IA a vérifié son propre code (compilation `gcc`, script Python) malgré les refus de commandes ; elle n'a pas testé le JavaScript dans un navigateur, ce qui explique sans doute le défaut du simulateur.
- Coût élevé pour une seule génération : 13 min 50 s, environ 106 000 tokens de sortie (3,66 $ au tarif public).
