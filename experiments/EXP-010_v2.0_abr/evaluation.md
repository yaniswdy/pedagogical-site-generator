# Évaluation — EXP-010

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude, en appliquant strictement les grilles comme pour EXP-007 à EXP-009. **Décision de l'étudiant (21/12/2026)**, après avoir lui-même testé le site : l'absence de représentation visuelle de l'ABR dans les laboratoires est un **défaut fonctionnel majeur**, car la manipulation directe des structures de données est une fonctionnalité centrale du projet, non un complément esthétique. L1 et Y2 sont réévalués selon les descripteurs (L1 : 2 → **1** ; Y2 : 2 → **1** ; L2 reste à **1**). Les autres notes proposées sont retenues (finalisation demandée par l'étudiant).

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du tag `skill-v2.0`.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : définition et propriété d'ordre, puis recherche (avec minimum et maximum), puis insertion, puis parcours (taille, hauteur), puis suppression, puis coût et défi final. Renvois explicites (« la recherche devient aussi lente qu'un parcours de liste (chapitre 6) », « le chapitre 6 y revient ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 15 SVG `role="img"` (ch. 1 : 5 ; 2 : 2 ; 3 : 2 ; 4 : 1 ; 5 : 4 ; 6 : 1). Arbres du cours, chemin de recherche, insertion selon l'ordre, ordres de parcours, trois cas de suppression (feuille, un enfant, successeur), arbre équilibré contre chaîne. Les 15 sont justes et lisibles dans les deux thèmes (`captures/fig-clair-*.png`, `fig-sombre-*.png`) et à 375 px : chacune ≤ 339 px de large, texte ≥ 11,2 px (`captures/journal-fig375.txt`, `fig375-*.png`) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : `Noeud **` pour pouvoir modifier le pointeur de l'appelant, hauteur −1 pour l'arbre vide, successeur pris dans le sous-arbre droit, libération en postfixe (enfants avant le parent) |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 6 exercices et 6 défis gradués : question sur le nombre de comparaisons, recherche récursive, insertion qui renvoie la racine, nombre de feuilles, `supprimer_min`, `est_abr`. Corrections détaillées (cas de base, coût, pièges) ; indices progressifs. Limites de validation de deux défis : voir Q1 |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 26 blocs `<pre>`, tous `language-c` (ch. 1 : 3 ; 2 : 5 ; 3 : 4 ; 4 : 7 ; 5 : 4 ; 6 : 3), 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 15 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all`, avec `abr.c` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 15 sorties sur 15 conformes au `.attendu`. Valeurs du texte vérifiées : 7 questions pour 1 à 100, feuilles 1, 4, 7, 13, n(n − 1) comparaisons pour des clés triées |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajout `cas_abr.c` (inclut `abr.c` sans le modifier) : arbre vide (recherche, taille 0, hauteur −1, suppression), un seul nœud, doublon refusé, suppression de la racine, nœud à deux enfants, peigne, `detruire` qui remet la racine à NULL : tout est juste (`verification/ajouts/sortie_verifier_c.txt`). Préconditions dites dans le texte (« L'arbre vide n'a pas de minimum ») |
| C4 | M | 3 | 3 | proposée par Claude | O(h) pour rechercher, insérer, supprimer ; h entre ⌊log₂ n⌋ et n − 1 ; parcours O(n) avec n + 1 appels sur NULL ; construction par clés triées n(n − 1) comparaisons, Θ(n²) contre O(n log n) ; tableau comparatif ABR / ABR dégénéré / tableau trié / liste chaînée exact |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : ABR (toutes les clés du sous-arbre, pas seulement les enfants), hauteur, feuille, successeur, parcours préfixe, infixe, postfixe. Aucune erreur relevée dans les 6 chapitres |
| S2 | M | 3 | 3 | proposée par Claude | Coûts justifiés : un niveau par tour de boucle, au plus h + 1 tours ; borne 2^(h+1) − 1 nœuds, d'où h ≥ ⌈log₂(n + 1)⌉ − 1 ; hauteur moyenne O(log n) pour un ordre aléatoire annoncée comme résultat admis ; AVL et rouge-noir signalés comme ouverture |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : clé, nœud, racine, sous-arbre, feuille, hauteur, successeur, arbre vide = `NULL` |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : réponse 3 au ch. 1, `rechercher` récursive, `ajouter` qui renvoie la racine, `nb_feuilles`, `supprimer_min`, `est_abr` avec bornes : toutes justes ; programmes de test conformes. **Remarque mineure à trancher** : la correction du ch. 4 dit qu'en renvoyant 1 pour l'arbre vide « on compterait alors les pointeurs NULL, soit n + 1 » ; c'est exact seulement si le cas de la feuille est retiré (registre n° 4) |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis (« structures et pointeurs en C, malloc et free, fonctions récursives ») ; un objectif avec des verbes d'action par chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Jeu « deviner un nombre entre 1 et 100 », avec une section qui dit où l'analogie cesse d'être valable : la forme de l'arbre dépend de l'ordre d'insertion |
| P3 | M | 3 | 3 | proposée par Claude | Progression : définir, puis chercher, puis insérer, puis parcourir, puis supprimer (qui réutilise minimum et insertion), puis mesurer le coût et vérifier la propriété |
| P4 | M | 3 | 3 | proposée par Claude | Six encadrés « Erreur fréquente » (ch. 1 : 2 ; ch. 2 à 5 : 1 chacun ; le ch. 6 traite le pire cas dans le cours), reliés au code (ex. résultat de l'appel récursif non rangé dans `a->gauche`, `racine = …` oublié) |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2. AVL et rouge-noir présentés comme hors du cours |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets Cours/Laboratoire/Code/Défi, barre de progression, retour à la carte (`captures/1280-*.png`) |
| U2 | M | 3 | 3 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages, 0 section trop large (`check-v1.txt`, `captures/375-*.png`). Correction V2 A1 confirmée (EXP-007 à 009 : 1) |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes clair et sombre du socle, regardés sur 14 pages et 30 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (accueil, ch. 1, 3, 5) : sections visibles (5 sur 5), figures affichées (5 sur 5), corrections en `<details>`, sommaire fixe « Dans ce chapitre » présent dans les 6 chapitres (correction V2 F1), 6 liens sur l'accueil. Perdus : onglets, coloration du code, activités (`captures/sansjs-*.png`). « Accessible, mise en forme dégradée » = 2, comme EXP-007 à 009 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 15 figures ont `role="img"` et un `aria-label` descriptif (ex. « Avant la suppression de 3 : le nœud 3, à supprimer, est en pointillés rouges ; son successeur 4… »). Défaut mineur hors figures : vue dynamique du simulateur, voir registre n° 5 |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 140 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript venant du site sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours complet, les simulateurs, les laboratoires et les défis (`journal-*.txt`). Les erreurs « neuf » de `journal-n2-y2.txt` viennent du script d'évaluation (voir « Vérifications non réalisées ») |

Sommes retenues : S 12/12, P 15/15, U 14/15, T 12/12. Erreurs bloquantes : 0.

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.0`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 3 | 3 | Cours, encadrés, figures, code, laboratoire, simulateurs et défis suivent le kit ; `check-v1.txt` : 0 erreur, 0 avertissement. Tableaux en `lx-tableau` (ch. 4 et 6) |
| D3 | M | 3 | 3 | Rien ne déborde à 375 px ; les 15 figures sont lisibles dans les deux thèmes, sans étiquette recouverte (défaut des essais V1.1 corrigé) |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan (`captures/1280-index.png`, `journal-parcours.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 2 (`journal-n2-y2.txt`) : Tab passe par Carte, onglets, thème, champ, boutons du laboratoire, « Précédent », « Suivant » ; focus visible sur chacun. Entrée sur « Suivant » mène à `#code`. Carte non rejouée au clavier |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaire de l'accueil et sommaire fixe de chaque chapitre, cours, figures, code, énoncés, indices, corrections lisibles |
| R1 | M | 3 | 3 | Parcours complet sur un profil neuf (`journal-parcours.txt`, `r-parcours-*.png`) : 01 à 06 débloqués dans l'ordre, un niveau par défi réussi, « Défi final accompli » |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture du navigateur (même machine) |
| L1 | M | 2 | 1 | Les opérations proposées sont les bonnes (ch. 2 : Chercher, Minimum, Maximum ; ch. 3 : Insérer, Afficher la hauteur, Tout libérer ; ch. 5 : Supprimer, Insérer, Afficher infixe), mais leur effet sur l'arbre n'est jamais visible (voir L2). Rien ne se manipule directement : l'élève clique sans voir la structure changer, le laboratoire est **décoratif** en pratique. Descripteur 1. **Retenue : 1** (décision de l'étudiant) |
| L2 | A + M | 1 | 1 | **Défaut majeur.** Les 3 laboratoires affichent toujours « Aucun nœud en mémoire », Racine NULL, Taille 0, Hauteur −1, dès l'état « Prêt » et après chaque opération, alors que le texte dit « L'arbre du cours est construit ». Aucune opération ne produit de changement visible. Cause : `apres` du laboratoire appelle `detruire(&racine)`, exécuté après chaque opération. Animation échantillonnée toutes les 150 ms : aucun arbre n'apparaît (`journal-labo.txt`, `journal-labo-animation.txt`, `labo-*.png`). `check-v1.txt` : laboratoire monté, 0 avertissement : le vérificateur V2 ne le voit pas (registre n° 1). Le laboratoire se monte et ne produit pas d'erreur JavaScript (pas 0), mais aucune opération ne marche du point de vue de l'élève : défaut majeur, descripteur 1. **Retenue : 1** |
| L3 | A + M | 2 | 2 | Figures et explications fixes pour recherche, insertion et suppression ; minimum/maximum, hauteur et « Tout libérer » sans figure. Sans arbre affiché (L2), l'élève ne peut pas relier l'explication à ce qu'il voit |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC |
| Y2 | M | 2 | 1 | Simulateurs fidèles (ch. 1, 2, 4, 6 rejoués pas à pas, `y2-*.png`) : arbre dessiné, pointeurs étiquetés, ligne courante surlignée, « (libérée) » et « → mémoire libérée » (correction V2 C1). Mais dans les 3 laboratoires, la vue ne suit **jamais** l'opération que l'élève exécute : arbre annoncé, mémoire vide après chaque opération. La vue reste fidèle au programme réellement exécuté (`avant`, opérations, puis `apres` qui détruit l'arbre) : ce n'est donc pas « la vue contredit le code » (0), mais un décalage systématique sur toutes les opérations de laboratoire, soit « décalages fréquents ». Descripteur 1. **Retenue : 1** (décision de l'étudiant ; proposée d'abord à 2) |
| Y3 | M | 3 | 3 | Accueil : « pas par un compilateur » ; limites annoncées par chaque activité |
| Q1 | A + M | 1 | 1 | Bonnes solutions acceptées, codes de départ refusés ; réponses fausses refusées avec un message propre : 13, 5, 4, 2 (ch. 1) ; version itérative (« n'appelle pas elle-même », exigence `recursive` V2), test NULL oublié (ch. 2) ; résultat non rattaché, doublons à droite (ch. 3) ; NULL compté, nœuds comptés (ch. 4) ; sans `free`, renvoi de NULL, lecture après `free` (ch. 5) ; bornes larges, test des seuls enfants (ch. 6).<br>**Réponse fausse acceptée** : au défi final, un `est_abr` qui ne resserre pas la borne à droite (`est_abr(a->droit, min, max)`) est accepté ; aucun cas de test n'a de clé mal placée à droite. Preuve par GCC : `verification/ajouts/q1_est_abr_faux.c` (« 8 avec 5 à droite : est_abr = 1 (attendu 0) »). Proposée : **1**, par la même application stricte que pour EXP-009 (registre n° 2).<br>Limite mineure : au ch. 2, une recherche récursive dans les deux sous-arbres, juste mais en O(n), est acceptée (registre n° 3) |
| Q2 | M | 3 | 3 | Retours propres à chaque erreur (ex. fuite : nœuds restés alloués ; lecture après `free`), indices progressifs, corrections justifiées |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; le défi final porte sur la propriété d'ABR elle-même |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 15 programmes de `code/` avec `abr.c` | compilent sans avertissement (options strictes et UBSan) ; 15 sorties conformes | — | `verifier_c.py` (copie de celui d'EXP-009, `liste.c` remplacé par `abr.c`) |
| Fonctions d'`abr.c`, cas limites | — | arbre vide, un nœud, doublon, racine supprimée, nœud à deux enfants, peigne, `detruire` : tout est juste | `cas_abr.c` ; sortie dans `sortie_verifier_c.txt` |
| Défi final, `est_abr` faux | — | la version qui ne resserre pas la borne à droite répond 1 sur un arbre 8 → 5 à droite | `q1_est_abr_faux.c` |
| Blocs HTML (26) | identiques aux fichiers de `code/` (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | fonctionnel (pédagogique / technique) | **majeure — priorité haute pour la prochaine version du skill** (décision de l'étudiant) | laboratoires des ch. 2, 3 et 5 | « Aucun nœud en mémoire », Racine NULL, Taille 0, Hauteur −1 en permanence ; `apres` = `detruire(&racine)` | site : ne rien détruire dans `apres`. Skill (prochaine version) : documenter que `apres` s'exécute après chaque opération ; la vérification devra contrôler que **chaque opération produit un changement visible et cohérent** dans la structure représentée (état initial non vide quand le texte l'annonce, état après opération différent et conforme à l'opération) | `captures/journal-labo.txt`, `journal-labo-animation.txt`, `labo-*.png` |
| 2 | pédagogique | moyenne (Q1 = 1) | défi du ch. 6 | `est_abr(a->droit, min, max)` accepté | ajouter un cas de test avec une clé trop petite placée à droite | `verification/ajouts/q1_est_abr_faux.c`, `sortie_verifier_c.txt` |
| 3 | pédagogique | mineure | défi du ch. 2 | recherche dans les deux sous-arbres acceptée (O(n), propriété d'ordre ignorée) | compter les appels, ou dire dans l'énoncé que ce point n'est pas vérifié | `captures/q-02-recherche-rcursive.png`, `journal-questions.txt` |
| 4 | scientifique | mineure | correction du défi du ch. 4 | « renvoyer 1 pour l'arbre vide (on compterait alors les pointeurs NULL, soit n + 1) » | préciser « si l'on retire aussi le cas de la feuille » | `site/04-parcours.html` |
| 5 | accessibilité | mineure | vue dynamique du simulateur, ch. 1 (premiers pas) | `aria-label` « racine undefined » pour un nœud non initialisé | socle : nommer la valeur « non initialisée » | `captures/journal-n2-y2.txt` |
| 6 | processus | mineure | trace | lecture des JS du socle (`vues.js`, `moteur.js`, `activites.js`) alors que SKILL.md dit qu'ils n'ont pas à être lus ; rapport final « toutes les activités ont été rejouées », inexact pour les laboratoires | — | `meta.md`, incidents 3 et 5 |

Aucune erreur de code C et aucune erreur bloquante.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine ; les défis comptent eux-mêmes les nœuds restants.
- Laboratoires à 375 px et carte au clavier : non rejoués.
- Répétition de l'essai : non faite.
- R2 : réouverture sur la même machine et le même profil seulement.
- `journal-n2-y2.txt` : les erreurs « Cannot read properties of null (reading 'neuf') » viennent du script d'évaluation, qui cliquait sur le bouton caché « Aller à la fin » d'un laboratoire sans opération en cours. Sans ce clic, 0 erreur JavaScript ; les lectures des laboratoires ont été refaites avec `exp10_labo.mjs`.
- `journal-navigateur.txt` : dans la partie « défi » du ch. 1 de ce premier script, les bonnes réponses apparaissent refusées. Même défaut de script qu'EXP-009 (mauvais champ) ; `journal-questions.txt` et `journal-parcours.txt` le remplacent.
- L'analyse des corrections et des cas de test des défis montre ce qui est accepté ou refusé sur les cas essayés ; elle ne prouve pas la correction générale des programmes.

## Observations

- **Déclenchement** : skill appelé seul, comme premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus de permission ; un seul cycle de vérification (0 erreur, 0 avertissement).
- **Comparé à EXP-004**, la baseline v0 sur les ABR, avec le même prompt : G2 passe de 1 à 3 (aucune figure affichée en v0), G4 de 2 à 3, G5 de 1 à 3 (15 blocs C sur 36 en v0), C3 de 2 à 3, S de 11/12 à 12/12, P de 14/15 à 15/15, U de 8/15 à 14/15 ; T reste à 12/12. L'erreur bloquante de la v0 (`window.ABR`) a disparu.
- **Corrections V2 confirmées** : A1 (375 px), B1 (figures lisibles, 0 avertissement), C1 (« libérée »), D/E (exigence `recursive` et contre-exemple refusé), F1 (sommaire fixe).
- **Défauts nouveaux, non vus par le vérificateur V2** : laboratoires vides (`apres` qui détruit l'arbre), **défaut fonctionnel majeur, priorité haute** pour la prochaine version (décision de l'étudiant) ; défi final qui ne teste qu'un côté de la propriété. Rien n'a été modifié pendant l'expérimentation.
- **Notes retenues** : grille v1.2 inchangée (S 12/12, P 15/15, U 14/15, T 12/12) ; grille complémentaire L1 = 1, L2 = 1, L3 = 2, Y2 = 1, Q1 = 1, le reste à 3. La grille v1.2 ne contient pas de critère sur les laboratoires : le défaut n'y apparaît pas.
- **Coût** : 4,99 $ et 18 min 31 s (EXP-009 : 3,93 $, 13 min 19 s).
