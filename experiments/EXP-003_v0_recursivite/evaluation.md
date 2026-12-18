# Évaluation — EXP-003

Grille : [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.1. Date : 18/12/2026.

Évaluateur : critères A = sorties des scripts ([check.txt](check.txt)) ; critères M = note proposée par Claude, **toutes retenues telles quelles par l'étudiant le 18/12/2026**.

## Notes

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | 7 chapitres : idée → pile d'appels → concevoir et prouver → formes → complexité → structures et diviser pour régner → retour sur trace ; objectifs et prérequis à l'accueil ; renvois explicites entre chapitres (« on le démontrera au chapitre 5 ») |
| G2 | A + M | 3 | 3 | A : script ; M : Claude | 3 SVG statiques (file d'attente, chaîne d'appels, arbre de `fib(4)`), schémas HTML (factorielle imbriquée, liste chaînée), 7 animations ou outils interactifs (arbre fractal, pile d'appels pas à pas, arbre des appels de Fibonacci avec / sans mémoïsation, parcours d'arbre, tri fusion, Hanoï avec pile des appels, N reines) ; chaque notion clé a sa figure. Dessins non regardés un par un |
| G3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Commentaires du *pourquoi* : « marquer AVANT les appels récursifs », « on annule ce choix », piège `memo={}`, `return` oublié marqué `# BUG` |
| G4 | A + M | 3 | 3 | A : script ; M : Claude | 16 exercices (★ ×5, ★★ ×7, ★★★ ×4), indice + correction en `<details>` (32), corrections avec variant, complexité et cas limites |
| G5 | A + M | 1 | 1 | script (comptage) ; blocs sans langage classés par Claude ; ajouté a posteriori (grille v1.2, ADR-008), note annoncée dans la démarche validée par l'étudiant le 18/12/2026 | 1 bloc C sur 79 de contenu (76 Python, 2 OCaml sans langage déclaré, classés à la main) : C minoritaire (`verification/original/`) |
| C1 | A | 3 | 3 | script | `check.txt` : 69/76 blocs Python s'exécutent seuls ; les 7 autres = 5 erreurs volontaires annoncées dans le code, 1 fragment, 1 bloc dépendant de l'énoncé (ces deux derniers s'exécutent dans le harnais). Bloc C : compile sans avertissement (options strictes). 2 blocs OCaml non exécutés (OCaml non installé) |
| C2 | A | 3 | 3 | script | `check.txt` : 20/20 `print` annotés conformes, 16/16 `assert` du site passés ; C : plantage annoncé à -O0 et absence de plantage à -O2 constatés. Valeurs numériques du texte recalculées : appels de `fib` (177 … 40 730 022 147), Ackermann, nombre de solutions des N reines, 2 057 nœuds pour N = 8, `binom(30, 15)` 310 235 039 appels, 73 682 façons de payer 2 € |
| C3 | A + M | 3 | 3 | A : script ; M : Claude | 28/28 cas limites ajoutés conformes (n = 0, liste et chaîne vides, un élément, valeur absente, arbre vide) ; cas limites traités dans le texte (n impair, `ancien == nouveau`, liste triée pour le tri rapide, profondeur de pile) |
| C4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Algorithmes conformes (Euclide, puissance rapide, tri fusion, dichotomie, ABR avec intervalle, retour sur trace avec annulation) ; complexités justes (théorème maître, `A(n) = 2F(n+1) − 1`, `2C(n, k) − 1`, Θ(n·n!) pour les permutations) |
| S1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Définitions justes : fonction récursive (directe / mutuelle), variant, récursivité terminale, mémoïsation, définition récursive des listes et arbres |
| S2 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Preuves complètes : correction de `puissance_rapide` par récurrence forte, formule et optimalité de Hanoï, formule du nombre d'appels de `fib` ; terminaison par variant, Syracuse et Ackermann correctement présentés |
| S3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Vocabulaire constant (cas de base, cas récursif, variant, acte de foi, cadre d'appel, descente / remontée) |
| S4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Corrections testées (asserts du site, harnais) ; aucune erreur relevée dans les valeurs recalculées |
| P1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Objectifs (6 verbes d'action) et prérequis précis à l'accueil |
| P2 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | File d'attente au cinéma bien reliée aux trois ingrédients (cas de base, cas récursif, progression), poupées russes, dossiers ; limites des analogies non signalées |
| P3 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | ★ ×5 → ★★ ×7 → ★★★ ×4, filtrage par niveau, renvoi au chapitre utile pour chaque exercice |
| P4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Tableau « Erreurs fréquentes » (symptôme et remède), pièges du double appel, des tranches, de `memo={}`, de la copie dans le retour sur trace ; contre-exemple d'ABR à trouver |
| P5 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Niveau L2 ; notions avancées (Ackermann, Karatsuba, NP-complétude) présentées comme ouvertures |
| U1 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Avec JS : menu latéral (chapitres numérotés, sous-sections de la page), page d'accueil avec parcours ; liens tous valides. Liens précédent / suivant non vérifiés. Sans JS : voir U4 |
| U2 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | À 375 px : défilement horizontal de la page sur 4 pages sur 10 (pile-appels 466 px, formes 474, complexite 443, memo 398), dû à des blocs de code et à un tableau — erreur n° 1. Même appréciation qu'EXP-001 et EXP-002. Non vu à l'œil |
| U3 | M | 1 | 1 | proposée par Claude, retenue par l'étudiant | Corps de texte conforme ; sous le seuil AA : thème sombre, blanc sur bleu `#7b93ff` 2,8:1 (étiquettes, bouton principal, lien actif) ; disques de Hanoï 2,1:1 ; thème clair : commentaires de code 4,3:1, `<summary>` des corrections 4,2:1, étiquettes de niveau 3,9:1 — erreur n° 2. Plus étendu qu'EXP-001 et EXP-002 (2) |
| U4 | M | 2 | 2 | proposée par Claude, retenue par l'étudiant | Sans JS : tout le texte, le code et les corrections restent lisibles (perte de texte de 1 à 7 %, aucun contenu masqué) ; perdus : menu latéral (seul un lien vers l'accueil par page) et les 7 animations — erreur n° 3 |
| U5 | A + M | 2 | 2 | A : script ; M : Claude | 3 SVG avec `role="img"` et `aria-label`, mais courts (« Chaîne d'appels ») ; le canevas de l'arbre fractal n'a aucune alternative ; les animations de pile et de Hanoï sont en HTML lisible |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 10 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 47 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude, retenue par l'étudiant | Aucune erreur dans la console sur les 10 pages, ni après un clic sur chacun des boutons de chaque page |

## Vérification du code (protocole §5 bis)

`verification/original/` : 76 blocs Python, 1 C, 2 texte (OCaml) extraits du site. Script reproductible : `verification/ajouts/tests_python.py`.

| Exemple | Code original seul | Avec ajouts | Ajouts effectués (`verification/ajouts/`) |
|---|---|---|---|
| 69 blocs Python | s'exécutent sans erreur | — | — |
| 5 blocs d'erreurs volontaires (`# BUG`, cas de base absent, `RecursionError` annoncée) | lèvent l'erreur annoncée | — | — |
| `formes_bloc15`, `exercices_bloc17` | `NameError` (fonctions ou données définies dans le bloc précédent) | s'exécutent | `tests_python.py` : blocs d'une page exécutés dans l'ordre, dans un espace commun |
| `introduction_bloc04` (turtle) | ouvre une fenêtre | s'exécute | module `turtle` factice |
| Sorties et cas limites | — | 20/20 `print` annotés, 16/16 `assert` du site, 28/28 cas limites | `tests_python.py` |
| Bloc C `somme_rec` | compile sans avertissement ; plante à -O0 (annoncé) | — | — |
| 2 blocs OCaml | non exécutés (OCaml non installé) | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | ergonomique | majeure | `pile-appels.html`, `formes.html`, `memo.html` (blocs de code), `complexite.html` (tableau) | largeur de page 466 / 474 / 398 / 443 px pour 375 px | `overflow-x: auto` sur les blocs de code et les tableaux | `check.txt`, section navigateur |
| 2 | ergonomique | majeure | `css/style.css` l. 50 (`--primary: #7b93ff` en thème sombre) ; disques de Hanoï ; commentaires de code | blanc sur `#7b93ff` 2,8:1 ; disques 2,1:1 ; commentaires 4,3:1 | foncer `--primary` en thème sombre (ou texte foncé dessus) ; foncer le gris des commentaires | `check.txt`, contrastes |
| 3 | ergonomique | mineure | `js/main.js` | menu latéral construit en JS | écrire le menu dans le HTML de chaque page | `check.txt` (sans JS : 1 lien par page de chapitre) |

## Vérifications non réalisées

- Dessins et animations regardés un par un (G2) ; seule l'absence d'erreur au clic a été vérifiée.
- Rendu mobile vu à l'œil (U2).
- Blocs OCaml (OCaml non installé).
- Page `memo.html` : non relue en détail (synthèse des chapitres) ; ses blocs de code sont dans le harnais.
- Validation HTML W3C ; répétition de l'essai (variabilité).

## Observations

- Contenu le plus riche des trois essais : preuves de terminaison et de correction, équations de récurrence, théorème maître, retour sur trace ; aucune erreur scientifique ou de code relevée.
- Python comme langage principal (comme EXP-001), avec des comparaisons C et OCaml.
- L'IA n'a exécuté aucun code (ses tentatives avec `node` ont été refusées, et elle n'a pas lancé `python` seul alors qu'il était autorisé) : elle a recalculé les résultats à la main, et ils sont tous justes.
- Contrairement à EXP-002, le site reste lisible sans JavaScript ; les défauts récurrents sans skill restent le débordement mobile et les contrastes.
- L'essai le plus long et le plus coûteux : 20 min 29 s, environ 156 000 tokens de sortie (5,13 $ au tarif public).
