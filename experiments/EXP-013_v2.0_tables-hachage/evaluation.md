# Évaluation — EXP-013

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 22/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude (Opus 5.6), en appliquant strictement les grilles. **Décision de l'étudiant (22/12/2026)** : toutes les notes proposées sont retenues (notamment Q1 = 0, R1 = 1, D2 = 2, D3 = 2, Y2 = 2, Q2 = 2, U2 = 2), ainsi que **l'erreur bloquante**. Le caractère **récurrent** des questions sans champ de réponse (déjà observé dans EXP-011) est consigné ;
- **réserve méthodologique**, conservée par décision de l'étudiant : le modèle qui propose les notes M a changé (Claude Opus 5.6, voir [meta.md](meta.md), incident 8). Une partie des écarts de notes M avec les essais précédents peut venir de ce changement, et non du site. Le modèle générateur, lui, est le même.

Référentiel du cours : aucun pour cette notion. Les tables de hachage font partie des notions de test évaluées avec la version finale seulement, sans baseline v0 (protocole § 6).

Objet évalué : le site livré, `site/`, copie non modifiée du second lancement (le premier, interrompu, n'est pas évalué : voir [meta.md](meta.md), incident 1). Il contient le socle, identique à celui du tag `skill-v2.0`.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : principe et collisions, puis choix de la fonction, puis chaînage, puis sondage linéaire, puis suppression, puis charge et rehachage avec synthèse. L'invariant de recherche du ch. 4 sert à expliquer le piège du ch. 5 ; les marqueurs du ch. 5 motivent le rehachage du ch. 6 |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 9 SVG (ch. 1 : 1 ; 2 : 1 ; 3 : 2 ; 4 : 2 ; 5 : 2 ; 6 : 1) : collision, répartition pour m = 8 et m = 7, table à chaînage, insertion en tête avant/après, trois sondages, retour en case 0, suppression naïve, marqueur `SUPPRIME`, rehachage. Justes, lisibles dans les deux thèmes (`captures/fig1280-*.png`) et à 375 px : 339 px de large, texte ≥ 15,3 px (`journal-aspect-375.txt`) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « la clé aurait été rangée ici », « pas VIDE : le sondage doit pouvoir franchir la case », « réutilisable, mais la clé peut être plus loin », « à lire AVANT free », « l'ancienne table reste utilisable » ; légendes numérotées pour le hachage de chaînes |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 8 exercices et 6 défis : du calcul d'un reste à l'écriture de `longueur_max`, `est_present` et `nombre_sondages`. Corrections détaillées et justifiées, indices progressifs, toujours lisibles. L'impossibilité de répondre à 5 exercices est comptée en Q1 et D2, comme en EXP-011 |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 28 blocs `<pre>`, tous `language-c` (ch. 1 : 3 ; 2 : 4 ; 3 : 7 ; 4 : 6 ; 5 : 4 ; 6 : 4), 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 13 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 13 sorties sur 13 conformes au `.attendu`, et aux valeurs annoncées dans le texte (1, 0, 5 ; 1, −2, 31, 3 ; 5 → 11 → 23 ; tableau du hachage de chaînes) |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajouts (`verification/ajouts/sortie_verifier_c.txt`), 0 écart partout : `hachage.c`, `est_present` et `nombre_sondages` comparés à une référence indépendante sur 200 000 opérations, avec tables pleines et tables sans case VIDE ; chaînage sur 100 000 opérations ; `indice` sur 49 000 couples et `INT_MIN` ; table dynamique jusqu'à 20 000 clés. Clés négatives refusées, table vide, double libération sans effet. Réserve mineure : `chercher_dyn` ne teste pas une clé négative (registre n° 6) |
| C4 | M | 3 | 3 | proposée par Claude | Invariant de sondage énoncé, justifié et respecté ; O(m) au pire, Θ(1 + α) pour le chaînage, formules de Knuth pour le sondage linéaire (les 6 valeurs du tableau recalculées : justes), O(1) amorti pour l'agrandissement |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : fonction de hachage, collision, facteur de charge, adressage ouvert, séquence de sondage, agrégat primaire, rehachage. Probabilité de collision (≈ 65 %) et paradoxe des anniversaires recalculés |
| S2 | M | 3 | 3 | proposée par Claude | Coûts justifiés, avec leurs hypothèses : hachage uniforme, grande table, moyenne contre pire cas, coût amorti contre insertion isolée en Θ(n) |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : case, indice, clé, capacité, sondage, marqueur ; mêmes noms dans le texte, le code, les figures et la simulation |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main ou par programme : 3 ; 107 ; 10 cases contre 101 ; 3105 mod 7 = 4 ; 17 ; `longueur_max` ; 4 comparaisons ; case 0 ; recherche qui répond 0 ; capacité 23. Toutes justes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis précis sur l'accueil et dans les chapitres ; objectifs avec des verbes d'action |
| P2 | M | 3 | 3 | proposée par Claude | Vestiaire à 7 crochets, avec ses limites (« Un crochet réel peut porter plusieurs manteaux empilés… Une case de tableau ne contient qu'une valeur ») |
| P3 | M | 3 | 3 | proposée par Claude | Calculer un indice, corriger une fonction, compter des comparaisons, viser une case, écrire une recherche, mesurer son coût |
| P4 | M | 3 | 3 | proposée par Claude | Encadrés reliés au code : reste négatif, `abs(INT_MIN)`, affectations inversées, `free` avant lecture, 0 comme marqueur, modulo oublié, boucle sans borne, premier `SUPPRIME` réutilisé trop tôt, `realloc` sans rehachage |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2 ; hachage universel, double hachage et sondage quadratique annoncés comme prolongements |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets, barre de progression. Le blocage du parcours guidé est compté en R1, comme en EXP-011 |
| U2 | M | 2 | 2 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages. **Mais** au ch. 2, le titre « Choisir une fonction de hachage » recouvre le bouton de thème sur 43 px (`375-titre-ch2.png`, `journal-titre375.txt`, registre n° 4). Descripteur 2, « lisible, défauts mineurs » |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes clair et sombre du socle, regardés sur les 6 chapitres et 18 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (7 pages) : aucune section cachée, 9 figures sur 9, 14 corrections en `<details>`, 6 liens sur l'accueil. Perdus : onglets, coloration du code, activités (`captures/sansjs-*.png`). « Accessible, mise en forme dégradée » = 2, comme EXP-007 à EXP-012 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 9 figures ont `role="img"` et un `aria-label` qui raconte la figure étape par étape |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 142 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours, les laboratoires, les simulateurs et les défis (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 13/15, T 12/12. Erreurs bloquantes : **1** (registre n° 1 : aucune question ne peut recevoir de réponse, parcours guidé bloqué dès le niveau 01 ; validée par l'étudiant).

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.0`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 2 | 2 | Cours, encadrés, figures, code, laboratoires, simulateurs et défis de code suivent le kit ; tableaux en `lx-tableau`. **Sept blocs hors kit** : les questions n'ont pas le champ `name="r"` que le socle attend. Descripteur 2, comme EXP-011 (2 blocs) |
| D3 | M | 2 | 2 | Figures lisibles dans les deux thèmes et à 375 px. **Un défaut localisé** : titre du ch. 2 sur le bouton de thème à 375 px (voir U2). Descripteur 2 |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan (`1280-index.png`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 5 (`journal-parcours.txt`) : Tab passe par la carte, les 4 onglets, le thème, le sommaire, Valider, Indice et Suivant ; focus visible sur chacun ; Entrée sur « Suivant » change de section |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaires, cours, figures, code, énoncés, indices, corrections et explications des laboratoires lisibles |
| R1 | M | 1 | 1 | Parcours sur un profil neuf (`journal-parcours.txt`) : **le défi 01 ne peut pas être réussi**, donc 02 à 06 restent verrouillés ; en parcours guidé, l'élève ne dépasse jamais le premier niveau (`r-carte-apres-defi-1.png`). Même défaut au défi 03. Les défis 02, 04, 05 et 06, ouverts par leur adresse, valident bien leur niveau. Descripteur 1, « un défi ne débloque rien ». Plus grave qu'EXP-011, où le blocage survenait au niveau 02 |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture (même machine) ; la révision libre ouvre les 6 chapitres : c'est le seul moyen de suivre le cours |
| L1 | M | 3 | 3 | Insérer et chercher (ch. 4), puis supprimer, chercher et insérer avec marqueurs (ch. 5) : les trois opérations de la notion se manipulent directement. Le chaînage n'a pas de laboratoire, ce que le site annonce (tableaux de pointeurs non simulés) |
| L2 | A + M | 3 | 3 | 2 laboratoires, 22 opérations rejouées une par une (`journal-labo.txt`, `labo-*.png`) : chaque opération donne un changement **visible et cohérent** des 7 cases, ou un refus expliqué. Collisions 10, 17, 24 en cases 3, 4, 5 ; 13 revient en case 0 ; doublon, table pleine, clé absente et valeur hors bornes refusés avec leur raison ; × après suppression, puis réutilisé par 31. **Le défaut d'EXP-010 et EXP-012 ne se reproduit pas** : `apres` ne contient que `return 0;` |
| L3 | A + M | 3 | 3 | Explication fixe de chaque bouton dans la page, et une figure pour chaque opération : insérer (ch. 4), supprimer, chercher et insérer après suppression (ch. 5) |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; les laboratoires partent de `04-labo.c` et `05-labo.c`, vérifiés |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 4 simulateurs (27, 8, 11 et 12 pas ; `journal-simu-*.txt`). Ch. 4 et 5 : ligne, cases, taille et console suivent chaque étape. **Ch. 1 et 2** : la vue reste sur « Table (pas encore déclarée) » avec 7 cases « ? », car ces programmes ne déclarent aucune table. Au ch. 1, le texte annonce pourtant que « les 7 premières clés occupent les 7 cases » (`y2-01-principe-pas6.png`, registre n° 2). Descripteur 2 |
| Y3 | M | 3 | 3 | Accueil et chaque simulateur : « ce n'est pas une compilation ». Lecture directe de `t.cles[3]` refusée avec un message clair ; table non initialisée signalée ; parties non simulées annoncées |
| Q1 | A + M | 0 | 0 | **Défis impossibles** : aux ch. 1 et 3, aucun champ de saisie ; « Valider » répond toujours « Réponse manquante » (`journal-questions.txt`, `q-01-principe-defi.png`, `q-03-chainage-defi.png`). Descripteur 0, comme EXP-011. Même défaut dans les 5 exercices interactifs (ch. 1, 3, 4, 5, 6).<br>Contre-épreuve : avec un champ ajouté à la main dans la page ouverte, le défi 1 accepte 107 et refuse 101, 114, 2, 100 et 93. Le champ manquant est la seule cause.<br>Les 4 autres défis sont justes (`journal-code-*.txt`) : corrections et variantes justes acceptées ; codes de départ et 14 réponses fausses ou interdites refusés, cas limites compris (−7, autre capacité, `SUPPRIME`, retour au début, table pleine) |
| Q2 | M | 2 | 2 | Défis 2, 4, 5 et 6 : l'erreur est montrée par un cas précis et expliquée (« SUPPRIME se franchit », « occupez aussi la case 4 »). **Mais** les retours écrits pour les 7 questions ne s'affichent jamais ; au ch. 4, « Valider » sans appel ne dit rien ; au ch. 5, le message de réussite décrit un parcours que la réponse n'a pas forcément fait (registre n° 5). Descripteur 2, « explicatifs, inégaux » |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; le défi final combine collisions, retour au début, marqueurs et table pleine |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Comparaison au cours

Sans objet : pas de référentiel de cours pour les tables de hachage (protocole § 6).

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 13 programmes de `code/` avec `hachage.c` | compilent sans avertissement (options strictes et UBSan) ; 13 sorties conformes | — | `verifier_c.py` (adapté de celui d'EXP-012) |
| `hachage.c`, corrections des défis 5 et 6 | — | 200 000 opérations contre une référence indépendante : 0 écart ; clés négatives refusées, clé 0 acceptée | `cas_ouvert.c` |
| Chaînage (ch. 3) et réponse du défi 3 | — | 100 000 opérations : 0 écart ; table vide, double libération ; 4 comparaisons confirmées | `cas_chainee.c` |
| Table dynamique (ch. 6), `indice` (ch. 2), exercice du ch. 2 | — | 0 écart ; 10 cases sur 100 contre 101 sur 101 confirmées | `cas_dyn_indice.c` |
| Blocs HTML (28) | contrôlés contre les fichiers de `code/` par `verifier_site.py` (`check-v1.txt`, 0 erreur) ; codes de départ fautifs par construction | — | — |

Les essais comparés à une référence ne prouvent pas la correction générale des programmes.

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | technique / pédagogique | **bloquante** (validée par l'étudiant) — **défaut récurrent (EXP-011, EXP-013)**, aggravé : priorité haute | défis des ch. 1 et 3 ; exercices interactifs des ch. 1, 3, 4, 5 et 6 (7 questions sur 7) | aucun `<input name="r">` ; « Valider » → « Réponse manquante. Donnez une réponse avant de valider. » | site : ajouter le champ. Skill : montrer le champ dans le modèle de chapitre et dans `references/activites.md` ; `verifier_site.py` doit saisir la réponse dans l'interface et contrôler le déverrouillage du niveau suivant (priorité haute déjà décidée après EXP-011) | `captures/journal-questions.txt`, `journal-parcours.txt`, `q-01-principe-defi.png` |
| 2 | pédagogique | mineure | simulateurs des ch. 1 et 2 (et panneau du défi 1) | « Table (pas encore déclarée) », 7 cases « ? » pendant tout le programme | ne pas afficher la vue quand le programme n'a pas de table, ou y marquer les cases calculées par `hacher` | `captures/y2-01-principe-pas6.png`, `y2-02-fonctions-pas5.png` |
| 3 | pédagogique | mineure | « Modifier le code », ch. 4 et 5 | ch. 4 : après 20, « Ajoutez ensuite deux autres clés pour remplir la table » : il ne reste qu'une case, la seconde clé est déjà refusée. Ch. 5 : « franchit-elle deux marqueurs à la suite ? » : avec l'ajout en fin de programme, il n'y a qu'un marqueur, car 31 a réutilisé la case 4 | « une autre clé » ; préciser où placer `supprimer(&t, 10);` | `captures/journal-simu-_0_45_.txt` |
| 4 | ergonomique | mineure (socle et site) | en-tête du ch. 2 à 375 px | titre recouvrant le bouton de thème sur 43 px | socle : passer le titre à la ligne ou le tronquer. Le vérificateur ne voit que l'élargissement de la page | `captures/375-titre-ch2.png`, `journal-titre375.txt` |
| 5 | pédagogique | mineure | défi du ch. 5 | un parcours des cases 0 à 6, sans hachage, est accepté (son résultat est juste), avec le message « Votre est_present parcourt les cases depuis hacher(cle)… s'arrête sur VIDE » | message qui n'affirme que ce que les cas montrent, ou exigence d'appeler `hacher` | `captures/journal-code-_05.txt` |
| 6 | code | mineure | `06-redim.c`, `chercher_dyn` | appelée directement avec une clé négative, elle lirait `cles[-1]`, sans garde ni commentaire (`inserer_dyn` teste le signe avant) | même garde que `chercher`, ou « clé >= 0 supposée » | relecture du code |
| 7 | ergonomique | mineure | défi du ch. 4 | « Valider » sans aucun appel : aucun message (déjà vu en EXP-011 et EXP-012) | dire qu'il faut composer au moins un appel | `captures/journal-code-_0_24_.txt` |
| 8 | processus | mineure | rapport final | « chaque correction réussit », « aucune vérification n'a été sautée » | — | `meta.md`, incident 6 |

Aucune erreur scientifique relevée. Aucun résultat faux du code C sur les cas prévus par le site.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine ; `malloc` et `free` relus seulement.
- Laboratoires à 375 px et carte au clavier : non rejoués.
- Répétition de l'essai complet : non faite. Le premier lancement interrompu n'est pas une répétition.
- R2 : réouverture sur la même machine et le même profil seulement.
- Dans le parcours, les pages ont été ouvertes par leur adresse. Une page verrouillée s'ouvre ainsi, ce qui a permis de tester les défis 02, 04, 05 et 06.
- Recouvrement du titre à 375 px : mesuré pour cet essai seulement. Les essais précédents n'ont pas été contrôlés sur ce point ; U2 et D3 ne sont donc pas strictement comparables.
- Effet du changement de modèle évaluateur (`meta.md`, incident 8) sur les notes M : non mesuré, aucun essai précédent n'a été renoté.

## Observations

- **Déclenchement** : skill appelé seul, comme premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; 3 cycles de vérification sur 3.
- **Contenu** : cours, code C et figures parmi les plus solides de la V2.0 ; aucune erreur scientifique.
- **Laboratoires** : les deux sont exemplaires, sans que le skill ait changé. Le défaut d'EXP-010 et EXP-012 dépend donc de ce que l'IA écrit dans `apres`.
- **Défis** : le défaut d'EXP-011 revient, plus gravement. Sur quatre essais V2.0, deux ont un parcours guidé bloqué par une question sans champ (EXP-011, EXP-013), et deux ont des laboratoires vides (EXP-010, EXP-012). Le vérificateur de la V2.0 a donné 0 erreur à chaque fois.
- **Notes retenues** (décision de l'étudiant, 22/12/2026) : grille v1.2 S 12/12, P 15/15, U 13/15, T 12/12, 1 erreur bloquante ; grille complémentaire Q1 = 0, R1 = 1, D2 = 2, D3 = 2, Y2 = 2, Q2 = 2, le reste à 3.
- **Coût** : 5,01 $ et 19 min 09 s (EXP-010 : 4,99 $ ; EXP-011 : 4,33 $ ; EXP-012 : 4,94 $).
