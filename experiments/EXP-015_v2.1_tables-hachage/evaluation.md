# Évaluation — EXP-015

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 22/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude Opus 5.6. **Décision de l'étudiant (22/12/2026)** : toutes les notes proposées sont retenues, sauf S2. Il a demandé de relire les deux passages concernés et a fixé la règle : 2 si la contradiction est confirmée, 3 sinon. Elle est confirmée : S2 passe de 3 à **2**.

Référentiel du cours : aucun pour cette notion, et pas de baseline v0 (protocole § 6). La comparaison porte sur EXP-013 (V2.0, même prompt).

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : problème et collisions, choix de la fonction, chaînage, sondage linéaire, suppression, coût et redimensionnement avec synthèse. L'invariant du ch. 4 explique le piège du ch. 5 |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 10 SVG (ch. 1 : 3 ; 2 : 2 ; 3 : 2 ; 4, 5, 6 : 1 chacun), contre 9 dans EXP-013. Contenu recalculé juste ; lisibles dans les deux thèmes (`fig-clair-*.png`, `fig-sombre-*.png`) et à 375 px : 339 px de large, texte ≥ 15,1 px. Réserve : registre n° 4 |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « surtout pas VIDE : la recherche s'y arrêterait », « on raccorde la liste avant de libérer », « à lire avant de modifier `m->suivant` » ; légendes numérotées |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 10 exercices et 6 défis, tous corrigés et justifiés (16 corrections, contre 14) ; indices progressifs. Limites de deux défis : voir Q1 |
| G5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | `check.txt` : 34 blocs de code (5, 5, 9, 7, 4, 4), tous en C |
| C1 | A | 3 | 3 | script | Les 17 programmes compilent sans avertissement avec les options strictes et UBSan (`sortie_verifier_c.txt`) |
| C2 | A | 3 | 3 | script | 17 sorties sur 17 conformes au `.attendu` |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajouts, 0 écart avec une référence indépendante : adressage ouvert sur 200 000 opérations (clés négatives, table pleine, aucune case VIDE) ; chaînage sur 100 000 opérations et 101 redimensionnements ; `reduire(INT_MIN, 7)` juste ; double destruction sans effet. Réserve mineure : registre n° 5 |
| C4 | M | 3 | 3 | proposée par Claude | Invariant de sondage énoncé et respecté ; O(1 + α) pour le chaînage, formules de Knuth avec leurs hypothèses (6 valeurs du tableau recalculées : justes), O(1) amorti pour l'agrandissement |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : collision, facteur de charge, adressage ouvert, séquence de sondage, grappe, pierre tombale |
| S2 | M | 3 | **2** | proposée par Claude | Coûts justes et justifiés, avec leurs hypothèses (chaînage, Knuth, coût amorti). **Contradiction confirmée à la relecture demandée par l'étudiant**, sur le choix de m, dont dépend la répartition des clés, donc le coût (voir « Décision sur S2 ») |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : clé, indice, case (synonyme « alvéole » annoncé au ch. 1), sondage, pierre tombale |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main ou avec GCC : toutes justes, dont l'ordre des listes du ch. 3 (20, 10, 15 et 9, 4) |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis ; objectif avec verbes d'action au début de chaque chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Vestiaire et parking, chacun avec la limite de l'image |
| P3 | M | 3 | 3 | proposée par Claude | Corriger un reste, compter des cases, parcourir une liste, viser une case, compter des sondages, puis compter des occurrences |
| P4 | M | 3 | 3 | proposée par Claude | Un encadré « Erreur fréquente » dans chaque chapitre, relié au code : reste négatif, début de chaîne seul, maillons non libérés, modulo oublié, `nb` et pierres tombales, indices non recalculés |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2 ; méthode de la multiplication et hachage aléatoire signalés en complément |
| U1 | M | 3 | 3 | proposée par Claude | Carte, sommaire du chapitre, onglets, progression, retour à la carte |
| U2 | M | 3 | 3 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages et dans les deux thèmes ; titre dégagé du bouton de thème partout. Laboratoires, simulateur du ch. 4, questions et défis du même format affichés ou utilisés à cette largeur (`journal-mobile.txt`, `m-*.png`). Gêne : champ de réponse haut de 21 px |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes clair et sombre regardés sur les 6 chapitres et les 10 figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript : sections, 10 figures sur 10, 16 corrections, sommaire et explications des laboratoires présents. Onglets, coloration et activités perdus : « accessible, mise en forme dégradée », comme EXP-013 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Chaque figure a un `aria-label` qui décrit son contenu, étape par étape |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 141 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | 0 erreur JavaScript sur les 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant les activités et le parcours (`journal-*.txt`) |

Sommes retenues : S 11/12, P 15/15, U 14/15, T 12/12. Erreurs bloquantes : 0.

### Décision sur S2

Passages relus dans leur contexte, `site/chapitres/02-fonctions.html`, section « Choisir la taille de la table » :

1. ligne 98, la règle : « choisir pour m un nombre premier, pas trop proche d'une puissance de 2 », puis, à la fin du même paragraphe : « C'est pourquoi la table du cours a 7 cases » ;
2. lignes 102 à 104, l'exercice 1 : il demande « une meilleure taille proche de 64 », et la correction donne 61 ou 67.

**Constat** : 64 = 2⁶. L'exercice demande donc une taille proche d'une puissance de 2, ce que la règle vient de déconseiller ; 7 = 2³ − 1 ne la suit pas non plus, alors que le cours le présente comme sa conséquence. Aucune phrase ne signale l'exception. La contradiction est réelle.

**Ce qui reste juste** : 8 cases utilisables sur 64 ; avec 61 ou 67, les multiples de 8 atteignent toutes les cases. Aucun résultat n'est faux ; c'est la seconde moitié de la règle qui est contredite, sans explication.

**Application du descripteur** (« Complexités annoncées ») : 3 = « justes et justifiées », 2 = « justes, non justifiées », 1 = « une erreur ». Aucune complexité annoncée n'est fausse, donc pas 1. Le 3 suppose des justifications sans défaut ; or celle du choix de m, dont dépend l'hypothèse de bonne répartition derrière le O(1) moyen, se contredit. **Note retenue : 2.**

**Limite de cette décision** : les deux passages parlent du choix de m et n'annoncent pas eux-mêmes un coût en O(…). Le descripteur 2 ne s'applique donc pas mot pour mot : les autres coûts du site sont bien justifiés. La note suit la règle fixée par l'étudiant.

## Grille complémentaire V1 (hors comparaison v0)

| Id | Type | EXP-013 (retenue) | Proposée | Retenue | Preuve |
|---|---|---|---|---|---|
| D1 | A + M | 3 | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.1`, README exclu |
| D2 | M | 2 | 3 | 3 | Activités, encadrés, figures et code suivent le kit. **Les 4 questions ont le champ `name="r"`** ; EXP-013 en avait 0 sur 7 |
| D3 | M | 2 | 3 | 3 | Figures lisibles dans les deux thèmes, titres dégagés à 375 px. Mineur, à 1280 px : le titre du ch. 4 est tronqué par « … » en thème clair (registre n° 7) |
| N1 | A + M | 3 | 3 | 3 | 6 niveaux cohérents avec le plan |
| N2 | M | 3 | 3 | 3 | Clavier rejoué au ch. 5 : tous les contrôles atteints dans l'ordre, Entrée agit (`journal-sansjs.txt`) |
| N3 | A + M | 3 | 3 | 3 | Sommaire, cours, figures, énoncés, corrections et explications des laboratoires présents sans JavaScript |
| R1 | M | 1 | 3 | 3 | Profil neuf, depuis la carte, souris et clavier : **6 niveaux réussis dans l'ordre**. Niveau suivant verrouillé avant chaque réussite ; une mauvaise réponse n'enregistre rien ; la bonne ouvre le suivant (`journal-parcours.txt`) |
| R2 | M | 3 | 3 | 3 | 6 niveaux terminés conservés après fermeture et réouverture du navigateur |
| L1 | M | 3 | 3 | 3 | Insérer, chercher et compter les sondages (ch. 4), supprimer en plus (ch. 5) : les opérations clés se manipulent. Le chaînage n'a pas de laboratoire, ce que le rapport final annonce |
| L2 | A + M | 3 | 3 | 3 | 31 opérations rejouées une par une, réinitialisations comprises : changement visible et cohérent, ou refus expliqué (table pleine, clé absente, clé hors bornes). 90 opérations pseudo-aléatoires comparées au vrai programme C : **0 écart** sur les 7 cases, `nb`, les compteurs et le résultat annoncé (`labo-comparaison.txt`) |
| L3 | A + M | 3 | 3 | 3 | Explication fixe de chaque bouton ; figure pour l'insertion (ch. 4), la suppression et la recherche (ch. 5) |
| Y1 | A | 3 | 3 | 3 | `check-v1.txt` : simulations conformes à GCC |
| Y2 | M | 2 | 3 | 3 | 4 simulateurs rejoués (5, 18, 10 et 12 pas) : ligne surlignée, variables, table, console et explication suivent. Les ch. 1 et 2, sans table, n'affichent plus la vue vide d'EXP-013. Les 5 modifications suggérées donnent le résultat attendu (`journal-simu-*.txt`) |
| Y3 | M | 3 | 3 | 3 | « Ce code n'est pas compilé », sous-ensemble annoncé, table non initialisée signalée, chaînes de caractères annoncées comme non simulées |
| Q1 | A + M | 0 | 1 | 1 | Les 6 défis sont faisables. Corrections et 5 variantes justes acceptées ; 3 codes de départ, 9 solutions de code fausses, 5 compositions fausses et 22 mauvaises réponses aux questions refusés.<br>**Trois réponses fausses acceptées**, prouvées avec GCC (`cas_defis_faux.c`) :<br>– ch. 1, `(cle + taille) % taille` : `indice(-8, 7)` donne −1 au lieu de 6, **un indice négatif, l'erreur même que le défi doit corriger** ;<br>– ch. 1, `7` écrit à la place de `taille` : tous les cas utilisent 7 ;<br>– ch. 3, recherche qui suppose la liste triée : la seule liste non vide essayée l'est.<br>Descripteur 1, « réponse fausse acceptée », lecture stricte d'EXP-014 |
| Q2 | M | 2 | 2 | 2 | Erreurs bien expliquées dans la plupart des cas (essai, attendu, obtenu, cause) ; au ch. 4, valider sans appel donne maintenant un message. **Mais** les trois solutions fausses reçoivent « Défi réussi », et 8 mauvaises réponses sur 22 seulement « Ce n'est pas la bonne réponse ». Descripteur 2, même lecture que pour EXP-014 |
| Q3 | M | 3 | 3 | 3 | Chaque défi porte sur l'objectif de son chapitre ; le défi final réutilise collisions, mise à jour et table pleine |
| H1 | A | 3 | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Comparaison avec EXP-013

| Point demandé | EXP-013 (V2.0) | EXP-015 (V2.1) |
|---|---|---|
| Champs de réponse | 0 question sur 7 | 4 sur 4, utilisables à la souris et au clavier |
| Validation des défis | 2 défis impossibles, 4 justes sur les réponses essayées | 6 faisables ; 3 réponses fausses acceptées (ch. 1 et 3) |
| Parcours guidé depuis la carte | bloqué au niveau 01 | 6 niveaux sur 6 |
| Laboratoires | 2, justes (22 opérations) | 2, justes (31 opérations, puis 90 comparées à GCC) ; valeurs associées et nombre de sondages en plus |
| Simulateurs | 4, dont 2 avec une vue vide inutile | 4, sans vue vide |
| Mobile (375 px) | titre sur le bouton de thème au ch. 2 (43 px) | titres dégagés, activités utilisables |
| Production | 13 programmes, 9 figures, 14 activités corrigées | 17 programmes, 10 figures, 16 activités corrigées |
| Durée, coût | 19 min 09 s, 5,01 $ | 17 min 35 s, 4,58 $ |

**Notes en hausse** : U2 (2 → 3), D2 (2 → 3), D3 (2 → 3), R1 (1 → 3), Y2 (2 → 3), Q1 (0 → 1) ; l'erreur bloquante disparaît. **Baisse** : S2 (3 → 2). EXP-013 énonce la même règle et utilise aussi 7 cases, mais n'en fait pas une conséquence de la règle, et son exercice remplace 100 par 101, sans contradiction. **Inchangé** : tout le reste, dont U4 = 2 et Q2 = 2.

**Reculs localisés**, sans effet sur les notes :
- 4 questions interactives au lieu de 7 : 6 des 10 exercices se corrigent seulement par lecture ;
- le défi du ch. 5 est une question ; dans EXP-013, on y écrivait une recherche. Le nombre de défis de code reste de 3.

### Réserves méthodologiques

- **Même évaluateur** : les notes M d'EXP-013 et d'EXP-015 sont proposées par le même modèle, Claude Opus 5.6. La réserve de changement de modèle ne joue donc pas entre ces deux essais.
- **Lecture plus stricte depuis EXP-014** pour Q2 : 2 et 2 ne signifient pas que les messages sont de même qualité.
- **Q1 : 0 et 1 ne mesurent pas la même chose.** Le 0 d'EXP-013 vient des questions sans champ ; ses défis de code n'avaient laissé passer aucune des réponses fausses essayées. Ici, tout est faisable, mais des réponses fausses passent. Les solutions essayées et les défis diffèrent : le nombre d'erreurs acceptées ne se compare pas.
- **Un seul essai par version** : la variabilité du modèle n'est pas mesurée. Les champs de réponse, le parcours et les titres correspondent à des corrections prévues dans la V2.1 ; pour Y2, la production et le coût, la cause n'est pas établie.
- Les laboratoires d'EXP-013 étaient déjà justes : ils ne permettent pas de conclure à un progrès.

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 17 programmes de `code/` avec `hachage.c` | compilent sans avertissement (options strictes et UBSan) ; 17 sorties conformes | — | `verifier_c.py` |
| Adressage ouvert | — | 200 000 opérations, 0 écart | `cas_ouvert.c` |
| Chaînage et redimensionnement | — | 100 000 opérations, 0 écart | `cas_chainee.c` |
| Laboratoires contre programme C | — | 40 + 50 opérations (dont 13 et 13 modifient la table), 0 écart | `comparer_labo.py`, `exp15.mjs` |
| Solutions fausses acceptées | — | −1 au lieu de 6 ; 5 au lieu de 2 ; −1 au lieu de 70 | `cas_defis_faux.c` |

Ces essais ne prouvent pas la correction générale des programmes.

## Registre des erreurs

| # | Type | Gravité | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | pédagogique | moyenne (Q1 = 1) | défi du ch. 1 | `(cle + taille) % taille` et `cle % 7` acceptés | ajouter une clé sous −`taille`, non multiple (−8), et une autre taille (12 et 5) | `journal-code-013.txt`, `sortie_verifier_c.txt` |
| 2 | pédagogique | moyenne (Q1 = 1) | défi du ch. 3 | recherche qui s'arrête dès qu'une clé est plus grande : acceptée | essayer aussi une liste non triée, comme celle de la figure du cours (22, 7, 12) | mêmes fichiers |
| 3 | scientifique | mineure (S2 = 2) | ch. 2, taille de la table | « pas trop proche d'une puissance de 2 », puis 7, 61 et 67 | dire que 61 et 67 évitent le facteur 8 mais restent proches de 64, ou choisir 97 | `site/chapitres/02-fonctions.html:98` et `:104` |
| 4 | scientifique | mineure | ch. 1, figure de la fonction de hachage | titre « hacher(cle) = cle % 7 », faux en C pour une clé négative, ce que la section suivante explique | « cle mod 7 » | `site/chapitres/01-idee.html:86` |
| 5 | code | mineure | `chercher`, `tc_chercher` | une valeur −1 stockée ne se distingue pas de `ABSENT` ; « valeurs >= 0 » est écrit dans `hachage.h`, pas dans le cours | le dire dans le cours | `cas_ouvert.c`, `site/code/hachage.h:12` |
| 6 | ergonomique | mineure | défis des ch. 1 et 5 | panneau de simulation vide ou « Aucune table déclarée pour l'instant » | ne pas afficher la vue sans table | `m-defi-01.png`, `q-05-suppression-defi.png` |
| 7 | ergonomique | mineure (socle) | ch. 4 à 1280 px, thème clair | titre tronqué : « le sondage linéa… » | socle : laisser passer le titre à la ligne | `labo-04-sondage-depart.png` |
| 8 | ergonomique | mineure | 4 questions | champ de réponse de 177 × 21 px, sans le style du kit | socle : styler ce champ | `journal-questions.txt` |

Aucune erreur bloquante. Aucun résultat faux du code C sur les cas prévus par le site.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine.
- Répétition de l'essai : non faite.
- À 375 px : défis « code à écrire » et composition du ch. 4 affichés, mais non remplis ; simulateurs des ch. 1, 2 et 5 non exécutés. Largeur émulée, pas de vrai téléphone.
- Un premier passage du parcours et du défi 4 a dépassé le délai de 110 s de mon script. Les deux ont été relancés en entier, avec une attente adaptée ; seuls ces passages complets sont archivés.
- Les cas essayés ne prouvent ni la justesse générale des corrections, ni le refus de toute solution fausse.

## Observations

- **Le défaut récurrent d'EXP-011 et EXP-013 ne se reproduit pas** : toutes les questions ont leur champ et le parcours va jusqu'au bout.
- **La limite des contre-exemples se confirme** : comme dans EXP-014, les réponses fausses acceptées ne figuraient pas dans la liste écrite par l'IA (5, 4 et 4 contre-exemples). Le vérificateur annonçait donc 0 erreur.
- Les cas du ch. 1 utilisent tous la même taille, et la seule liste non vide du ch. 3 est triée : **des cas trop semblables** laissent passer ces erreurs. Piste, non réalisée : faire varier chaque paramètre de la fonction demandée.
