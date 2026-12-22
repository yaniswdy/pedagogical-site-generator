# Évaluation — EXP-014

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 22/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude. **Décision de l'étudiant (22/12/2026)** : notes proposées retenues, notamment Q1 = 1 et Y2 = 2. Il a demandé de revérifier Q2 en appliquant strictement son descripteur ; après vérification, Q2 passe de 3 à **2**.

**Réserve méthodologique** : les notes M sont proposées par Claude Opus 5.6, comme pour EXP-013 ; celles d'EXP-010 l'avaient été par un autre modèle. L'effet de ce changement n'est pas mesuré.

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : définition et propriété, recherche, insertion, parcours (taille, hauteur, libération), suppression, complexité et défi final. Un même arbre exemple (9 clés) sert partout |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 20 SVG (ch. 1 : 7 ; 2 : 2 ; 3 : 4 ; 4 : 2 ; 5 : 4 ; 6 : 1), contre 15 dans EXP-010. Tous justes et lisibles dans les deux thèmes (`fig-clair-*.png`, `fig-sombre-*.png`) et à 375 px : ≤ 339 px de large, texte ≥ 11,9 px (`journal-aspect-375.txt`) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : `struct Noeud *` avant la fin du `typedef`, `Noeud **`, libération postfixe (« sinon on perdrait leur adresse ») |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 7 exercices et 6 défis, tous corrigés avec justification (13 blocs `lx-correction`, contre 12 dans EXP-010) ; indices progressifs. Limites de deux défis : voir Q1. Le défi du ch. 5 n'est plus du code à écrire (voir « Comparaison ») |
| G5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | `check.txt` : 27 blocs de code, tous en C (3, 6, 5, 7, 3, 3) |
| C1 | A | 3 | 3 | script | Les 16 programmes compilent sans avertissement avec les options strictes et UBSan (`sortie_verifier_c.txt`) |
| C2 | A | 3 | 3 | script | 16 sorties sur 16 conformes au `.attendu` |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajout `cas_abr.c` : arbre vide, un nœud, doublon, suppression de la racine, deux enfants, peigne, `liberer_arbre` qui remet la racine à NULL : tout est juste |
| C4 | M | 3 | 3 | proposée par Claude | O(h) pour rechercher, insérer, supprimer ; h entre ⌊log₂ n⌋ et n − 1, démontré ; parcours en O(n) ; AVL et rouge-noir : bornes exactes |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : propriété sur tout le sous-arbre, hauteur en arêtes (−1 pour l'arbre vide), feuille, successeur. Aucune erreur relevée dans les 6 chapitres |
| S2 | M | 3 | 3 | proposée par Claude | Coûts justes et justifiés. **Remarque mineure à trancher** : le ch. 2 annonce « jusqu'à h + 1 cadres de pile », alors que sa propre correction et le ch. 4 donnent h + 2 appels (le dernier sur `NULL`). L'ordre de grandeur O(h) reste juste (registre n° 4) |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : clé, nœud, fils, sous-arbre, successeur. Écrit « noeud » sans ligature (typographie) |
| S4 | M | 3 | 3 | proposée par Claude | Corrections relues, et programmes de correction conformes sous GCC |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis au ch. 1 ; objectifs avec verbes d'action à chaque chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Jeu du nombre mystère, avec un encadré « Où l'analogie cesse d'être valable » |
| P3 | M | 3 | 3 | proposée par Claude | Du QCM (ch. 1) à la fonction récursive, la construction d'un arbre, le comptage, puis `est_abr`. Le ch. 5 est un peu plus facile que le ch. 4 ; l'ensemble reste régulier |
| P4 | M | 3 | 3 | proposée par Claude | Encadrés « Erreur fréquente » dans les ch. 1 à 5, reliés au code |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2 ; AVL et rouge-noir signalés comme hors programme |
| U1 | M | 3 | 3 | proposée par Claude | Carte, sommaire du chapitre, onglets, progression, retour à la carte |
| U2 | M | 3 | 3 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages, dans les deux thèmes ; titre dégagé du bouton de thème ; laboratoires utilisables (`375-*.png`) |
| U3 | M | 3 | 3 | proposée par Claude | Deux thèmes du socle regardés sur les 6 chapitres et les 20 figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript : sections, figures (20 sur 20), corrections, sommaire et explications des laboratoires présents (`journal-sansjs.txt`). Onglets, coloration et activités perdus : « accessible, mise en forme dégradée », comme EXP-010 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Chaque figure a un `aria-label` qui décrit l'arbre avant et après (ex. ch. 5, cas 1) |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 145 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | 0 erreur JavaScript sur les 7 pages, dans les 2 thèmes et aux 2 largeurs, ainsi que dans les laboratoires, les défis et le parcours (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 14/15, T 12/12. Erreurs bloquantes : 0. **Identiques aux notes retenues d'EXP-010, critère par critère.**

## Grille complémentaire V1 (hors comparaison v0)

| Id | Type | EXP-010 (retenue) | Proposée | Retenue | Preuve |
|---|---|---|---|---|---|
| D1 | A + M | 3 | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.1`, README exclu |
| D2 | M | 3 | 3 | 3 | Cours, encadrés, figures, code, laboratoires et défis suivent le kit ; 0 erreur, 0 avertissement |
| D3 | M | 3 | 3 | 3 | Aucun débordement à 375 px, figures lisibles dans les deux thèmes, titre dégagé. Tableaux sans bordure et serrés : rendu du socle, identique dans EXP-010 (mesuré) |
| N1 | A + M | 3 | 3 | 3 | 6 niveaux cohérents avec le plan (`journal-parcours.txt`) |
| N2 | M | 3 | 3 | 3 | Clavier rejoué au ch. 5 : tous les contrôles atteints, focus visible, Entrée agit. Entrée à la souris vérifiée depuis la carte ; choix du niveau par la liste accessible |
| N3 | A + M | 3 | 3 | 3 | Sommaire, cours, figures, code, énoncés, corrections et explications des laboratoires présents sans JavaScript |
| R1 | M | 3 | 3 | 3 | Profil neuf, depuis la carte : 6 niveaux réussis dans l'ordre. Chaque niveau suivant est verrouillé avant la réussite ; une mauvaise réponse n'enregistre aucun score et n'ouvre rien ; la bonne ouvre le suivant |
| R2 | M | 3 | 3 | 3 | 6 niveaux terminés conservés après fermeture et réouverture du navigateur ; révision libre utilisée pour les autres essais |
| L1 | M | 1 | 3 | 3 | Insérer et Rechercher (ch. 3), Supprimer et Insérer (ch. 5) : les trois opérations clés se manipulent sur un arbre visible. Limite : minimum, maximum et parcours n'ont pas de laboratoire, et le ch. 2 (recherche) non plus |
| L2 | A + M | 1 | 3 | 3 | **Défaut majeur d'EXP-010 disparu.** Départ correct (arbre vide annoncé ; arbre exemple de 9 clés), chaque opération change le dessin ou explique son refus (doublon, clé absente, valeur hors bornes, arbre vide), « Réinitialiser » juste (`journal-labo-*.txt`, `labo-*.png`). 70 opérations pseudo-aléatoires comparées au vrai programme C : **0 écart** sur l'arbre, la taille, la hauteur et la racine (`journal-labo-gcc.txt`). Limite : le chemin suivi est donné en texte, non surligné sur l'arbre |
| L3 | A + M | 2 | 3 | 3 | Recherche, insertion et suppression : figure et explication fixes pour chacune, avant et après |
| Y1 | A | 3 | 3 | 3 | `check-v1.txt` : simulations conformes à GCC ; laboratoires comparés au programme C |
| Y2 | M | 1 | 2 | 2 | 4 simulateurs (ch. 1 à 4) rejoués pas à pas : ligne surlignée, variables, pile d'appels, console et arbre suivent ; modifications proposées conformes à l'annonce, dont infixe (1 3 6 8 10 14) et postfixe (1 6 3 14 10 8). **Étape peu claire** : les pointeurs sont donnés par « → n° 2 », mais les nœuds dessinés ne portent pas ce numéro, et `a` n'est pas placé sur l'arbre pendant le parcours (`y2-04-parcours-pas12.png`). EXP-010 écrivait « a (prefixe) » au-dessus du nœud (`y2-04-parcours-pas25.png`). Mêmes numéros sans repère dans les laboratoires. Descripteur 2 (registre n° 2) |
| Y3 | M | 3 | 3 | 3 | « Ce code n'est pas compilé », sous-ensemble annoncé, « Vérifié sur N essais : cela ne prouve pas que le code est juste dans tous les cas » |
| Q1 | A + M | 1 | 1 | 1 | Corrections acceptées, codes de départ refusés, plusieurs cas dont l'arbre vide. Réponses fausses des 5 questions refusées ; 20 solutions de code fausses ou interdites (défis et exercice du ch. 3) refusées avec un message utile, dont **la borne droite non resserrée, acceptée dans EXP-010**.<br>**Deux réponses fausses encore acceptées**, prouvées avec GCC (`cas_defis_faux.c`) : ch. 4, une feuille reconnue au seul fils droit `NULL` (9, 5, 3, 7 : 1 au lieu de 2) ; défi final, `a->cle < borne_inf` (5 avec 5 à droite accepté). Chaque fois, le cas symétrique manque. Même application stricte que pour EXP-009 et EXP-010 : **1** (registre n° 1) |
| Q2 | M | 3 | 3, puis 2 | 2 | Descripteur 3, trois conditions : « chaque erreur est expliquée ; les indices progressent ; la correction justifie la démarche ». Les deux dernières sont remplies. **La première ne l'est pas** :<br>– ch. 4, solution fausse (fils droit seul testé) : « Défi réussi. Votre fonction donne le bon nombre de feuilles sur les cinq arbres… » ;<br>– défi final, solution fausse (doublon à droite admis) : « Défi réussi. Votre fonction […] refuse les deux clés cachées et le doublon : les contraintes des ancêtres descendent bien des deux côtés. »<br>Ces phrases sont vraies pour les cas essayés, et suivies de « Vérifié sur 5 essais : cela ne prouve pas que le code est juste dans tous les cas ». Mais l'erreur n'est pas signalée, et le second message laisse croire que tout doublon est refusé, alors que seul un doublon à gauche est essayé. De plus, 5 valeurs fausses essayées dans les questions reçoivent seulement « Ce n'est pas la bonne réponse ».<br>Les autres erreurs sont bien expliquées (cas, attendu, obtenu, cause probable). Descripteur 2, « explicatifs, inégaux » (`journal-code-*.txt`, `journal-questions.txt`) |
| Q3 | M | 3 | 3 | 3 | Chaque défi vérifie l'objectif du chapitre ; `est_abr` mobilise la propriété entière. Au ch. 5, le défi fait prévoir la suppression sans la faire coder |
| H1 | A | 3 | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Comparaison avec EXP-010

| Point demandé | EXP-010 (V2.0) | EXP-014 (V2.1) |
|---|---|---|
| Manipulation visuelle dans les laboratoires | 3 laboratoires, arbre jamais affiché | 2 laboratoires, arbre affiché et mis à jour à chaque opération |
| Code exécuté et visualisation | vue vide après chaque opération | 70 opérations, 0 écart avec le programme C ; mais pointeurs non repérés sur l'arbre |
| Solutions incorrectes aux défis | 1 acceptée parmi celles essayées | borne droite refusée ; 2 autres, essayées en plus, acceptées |
| Parcours guidé depuis la carte | 6 sur 6 | 6 sur 6 |
| Aspect | titre et bouton de thème se recouvraient à 375 px | dégagés ; 20 figures au lieu de 15 ; même habillage |

**Améliorations** : L1 (1 → 3), L2 (1 → 3), L3 (2 → 3), Y2 (1 → 2). **Baisse** : Q2 (3 → 2). Dans EXP-010 aussi, une solution fausse recevait « Défi réussi », sans que cela soit compté dans Q2 : cette baisse vient au moins en partie d'une lecture plus stricte, et ne prouve pas un recul du site. L'archive d'EXP-010 n'est pas modifiée. **Inchangé** : Q1 = 1, mais avec d'autres erreurs, moins évidentes. Des solutions fausses supplémentaires ont été essayées ici : le nombre d'erreurs acceptées ne se compare donc pas directement.

**Reculs localisés**, sans effet sur les autres notes :
- plus d'étiquette de pointeur (`racine`, `a (prefixe)`) sur l'arbre des simulateurs (compté dans Y2) ;
- plus de laboratoire au ch. 2 : Chercher passe au ch. 3, Minimum et Maximum n'ont plus de bouton ;
- défi du ch. 5 : une question remplace l'écriture de `supprimer_min`. 3 défis demandent d'écrire du code (ch. 2, 4, 6), et celui du ch. 3 de composer des appels.

Un seul essai par version : ces écarts peuvent aussi venir de la variabilité du modèle. Seule la disparition du laboratoire vide s'explique directement par une correction du socle.

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 16 programmes de `code/` avec `abr.c` | compilent sans avertissement (options strictes et UBSan) ; 16 sorties conformes | — | `verifier_c.py` |
| Fonctions d'`abr.c`, cas limites | — | tout est juste | `cas_abr.c` ; sortie dans `sortie_verifier_c.txt` |
| Laboratoires contre programme C | — | 30 + 40 opérations (dont 5 et 17 modifient l'arbre), 0 écart | `comparer_labo.py`, `exp14.mjs` |
| Solutions fausses acceptées | — | 1 au lieu de 2 ; 1 au lieu de 0 | `cas_defis_faux.c` |

## Limite des contre-exemples générés par l'IA

La V2.1 demande à l'IA de fournir, pour chaque défi « code à écrire », des solutions fausses (`contreExemples`). Le vérificateur contrôle que les cas de test les refusent.

- **Ce que le contrôle a apporté** : les solutions fausses fournies sont toutes refusées, dont la borne droite non resserrée, acceptée dans EXP-010.
- **Ce qu'il n'a pas vu** : la même IA écrit la correction, les cas de test et les contre-exemples. Une erreur à laquelle elle ne pense pas manque aux trois.
  - Ch. 4 : la liste contient `||` au lieu de `&&`, mais pas le test d'un seul fils. Aucun arbre d'essai n'a de nœud à seul fils gauche portant deux feuilles.
  - Défi final : la liste contient les inégalités larges des deux côtés à la fois. Le doublon à gauche suffit à les refuser, ce qui masque l'absence de doublon à droite.
- **Conséquence** : « 0 erreur » signifie que *les contre-exemples fournis* sont refusés. Cela ne prouve ni que le défi refuse toute solution fausse, ni que la correction est juste en général. Les deux solutions trouvées ici ne forment pas non plus une liste complète.
- **Ce qui l'a révélée** : des solutions fausses écrites par l'évaluateur, puis confirmées avec GCC. Cette vérification indépendante reste nécessaire.
- **Piste, non réalisée** : demander, pour chaque condition symétrique (gauche/droite, borne basse/haute), une solution fausse par côté et un cas qui la distingue.

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | pédagogique | moyenne (Q1 = 1) | défis des ch. 4 et 6 | `if (a->droit == NULL) return 1;` et `a->cle < borne_inf` acceptés | ajouter les cas symétriques : nœud avec un seul fils gauche qui porte deux feuilles ; doublon à droite | `journal-code-*.txt`, `sortie_verifier_c.txt` |
| 2 | pédagogique | moyenne (Y2 = 2) | simulateurs et laboratoires | « → n° 2 », numéro absent du dessin | dessiner le nom du pointeur ou le numéro du nœud | `y2-04-parcours-pas12.png` |
| 3 | pédagogique | mineure | défi du ch. 3 | 4 inséré deux fois : accepté malgré « chacune une fois » | refuser un appel en double, ou retirer la consigne | `journal-code-*.txt` |
| 4 | scientifique | mineure | ch. 2, version récursive | « jusqu'à h + 1 cadres de pile » | h + 2, comme dans la correction | `site/chapitres/02-recherche.html:141` et `:188` |
| 5 | pédagogique | mineure (Q2 = 2) | messages de réussite des défis des ch. 4 et 6 | « refuse […] le doublon » alors qu'un seul côté est essayé | nommer exactement les cas essayés (« un doublon à gauche ») ; la cause est le n° 1 | `journal-code-*.txt` |
| 6 | processus | mineure | trace | lecture partielle de `moteur.js`, comme EXP-010 | — | `meta.md`, incident 3 |

Aucune erreur de code C et aucune erreur bloquante. La recherche en O(n) du ch. 2 reste acceptée, mais l'énoncé dit désormais que ce point n'est pas vérifié.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine.
- Répétition de l'essai : non faite.
- Entrée depuis la carte : faite dans l'ordre des niveaux et sur le bouton du panneau. Un premier passage du script cliquait pendant l'animation de fin de niveau et la page ne s'ouvrait pas. Le clic est ignoré pendant cette animation, sans message (page non ouverte après 1,5 s d'attente, ouverte après 4 s) ; `carte.js` n'a pas changé depuis la V2.0 (`journal-carte.txt`). Gêne mineure du socle, non comptée contre ce site.
- Les cas essayés ne prouvent ni la justesse générale des corrections, ni le refus de toute solution fausse.

## Observations

- **Correction V2.1 confirmée en génération sur cette notion** : laboratoires visibles, toutes les questions ont un champ de réponse, contre-exemples fournis et refusés, titre dégagé à 375 px.
- **Ce que la V2.1 ne garantit pas** : ses contre-exemples sont choisis par l'IA qui écrit le défi. Les deux solutions fausses acceptées ne figuraient pas dans sa liste, donc le vérificateur annonçait 0 erreur (voir « Limite des contre-exemples »).
- **Coût** : 4,74 $ et 18 min 10 s (EXP-010 : 4,99 $, 18 min 31 s).
