# Évaluation — EXP-012

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude, en appliquant strictement les grilles comme pour EXP-007 à EXP-011. **Décision de l'étudiant (21/12/2026)** : toutes les notes proposées sont retenues (notamment L1 = 2, L2 = 1, L3 = 2, Y2 = 2, Q2 = 2). Le laboratoire vide du ch. 5 est conservé comme **défaut majeur non bloquant**. Son caractère **récurrent** (déjà observé dans EXP-010) en fait une **priorité haute pour la V2.1**.

Référentiel du cours : aucun pour cette notion. Les files font partie des notions de test évaluées avec la version finale seulement, sans baseline v0 (protocole § 6).

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du tag `skill-v2.0`.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : l'intuition FIFO, puis le tableau circulaire (pourquoi deux idées naïves échouent), puis le code de chaque opération, puis le type abstrait et la rotation, puis la file chaînée, puis les applications et une synthèse. Renvois explicites entre chapitres (« C'est exactement ce que fera le chapitre 5 », « Passer une personne, c'est un cran de rotation (chapitre 4) ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 13 SVG dans des figures (ch. 1 : 2 ; 2 : 4 ; 3 : 2 ; 4 : 1 ; 5 : 3 ; 6 : 1) : file d'attente, pile contre file, décalage en O(n), file qui glisse, anneau avec modulo, vide et pleine indiscernables sans `taille`, enfiler et défiler avant/après, trois crans de rotation, chaîne avec `tete` et `queue`, enfiler et défiler chaînés, graphe du parcours en largeur. Justes et lisibles dans les deux thèmes (`captures/fig-clair-*.png`, `fig-sombre-*.png`) et à 375 px : 339 px de large, texte ≥ 11,9 px (`captures/journal-fig375.txt`, `fig375-*.png`) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « les cases de donnees restent indéterminées : on ne les lit jamais », « la tête avance d'une case, en faisant le tour », « la file devient vide : queue ne doit pas pendre », « la longueur ne change pas pendant la rotation » ; légendes numérotées pour `enfiler` |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 10 exercices et 6 défis gradués : pile ou file, case libre, `tete` et `taille` après 20 alternances, test de file pleine faux, `vider`, `afficher`, nombre d'appels d'une rotation, coût d'une variante chaînée, fuite par `fc_initialiser`, tourniquet. Corrections détaillées et justifiées, indices progressifs |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 25 blocs `<pre>`, tous `language-c` (ch. 1 : 3 ; 2 : 2 ; 3 : 7 ; 4 : 3 ; 5 : 7 ; 6 : 3), 0 bloc dans un autre langage |
| C1 | A | 3 | 3 | script | Les 15 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all` et `file.c` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 15 sorties sur 15 conformes au `.attendu`. Sorties annoncées dans le texte conformes (10, 20, 20, 30, 40 ; 0, 1, 2, 7, 30 ; 6 3 ; 17 3 3, 0 0, 24 3 7 ; 1 2 1, 1 6 1, 0 0 ; 3, 4, 1, 8 ; ordre de fin du tourniquet). Les deux affirmations du ch. 3 sur des codes fautifs sont vérifiées par GCC : test `taille > CAPACITE` → la tête est écrasée et `taille` passe à 9 ; passage par valeur → file de l'appelant inchangée (`verification/ajouts/temoin_erreurs_texte.c`) |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajouts : `cas_tableau.c` (vide, pleine avec refus, 21 tours du tableau, `somme` et `indice_dernier` après le tour, valeur négative, `survivant` comparé à la récurrence sur 96 couples (n, k), 0 écart) et `cas_chainee.c` (vide, un élément, retrait jusqu'à vide puis réenfilage, 10 002 éléments, `fc_vider` sur file vide). Tout est juste (`verification/ajouts/sortie_verifier_c.txt`) |
| C4 | M | 3 | 3 | proposée par Claude | O(1) pour chaque opération, justifié sur le code (aucune boucle) ; O(n) de l'idée naïve ; O(n) de la rotation ; O(n) de `fc_vider` ; O(n × k) pour Josèphe ; O(n) pour défiler en fin de chaîne simple ; espace fixe du tableau contre un pointeur par maillon |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : FIFO, tête, queue, enfiler, défiler, invariant, type abstrait, interface, implémentation, tampon. Aucune erreur relevée dans les 6 chapitres ; tourniquet, parcours en largeur et Josèphe refaits à la main |
| S2 | M | 3 | 3 | proposée par Claude | Coûts justifiés (voir C4). Discussion des choix : garder `taille` ou laisser une case vide, sens de la chaîne, tableau ou chaîne (tableau comparatif) |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : tête, queue, enfiler, défiler, cran de rotation, précondition, invariant ; même lexique dans le texte, le code, les figures et la simulation |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : pile ou file, case 2, `tete = 4` et `taille = 8`, test `>` faux, `vider` en O(1), `afficher`, 15 appels plus `longueur`, coûts de la variante chaînée, fuite de deux maillons, tourniquet (3 à l'instant 3, 1 à 4, 2 à 6), `indice_dernier`, `somme`, `retirer_en_tete`, `survivant`. Toutes justes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis sur l'accueil et dans les chapitres (C, pointeurs, `malloc` et `free`, listes chaînées au ch. 5) ; trois objectifs avec des verbes d'action par chapitre |
| P2 | M | 3 | 3 | proposée par Claude | File d'attente de boulangerie, avec ses limites (« un client peut partir avant son tour… une file informatique interdit tout cela », pas de « file pleine »), puis imprimante, clavier, ordonnanceur |
| P3 | M | 3 | 3 | proposée par Claude | Utiliser, puis représenter dans un tableau, puis programmer, puis abstraire, puis chaîner, puis appliquer |
| P4 | M | 3 | 3 | proposée par Claude | Encadrés « Erreur fréquente » reliés au code : `premier` sur file vide, modulo oublié, passage par valeur, file non initialisée, consultation qui vide la file, `while (!est_vide)` dans une rotation, pointeur de queue pendant, `free` oublié |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2 ; deque, file de priorité et graphe annoncés comme prolongements |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets, barre de progression, écran de fin de niveau et de parcours (`captures/1280-*.png`, `r-*.png`) |
| U2 | M | 3 | 3 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages, 0 section trop large (`check-v1.txt`, `captures/375-*.png`) ; le code défile dans son cadre |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes clair et sombre du socle, regardés sur 14 pages et 26 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (accueil, ch. 1, 2, 5) : sections visibles (5 sur 5, 4 sur 4, 5 sur 5), figures affichées, corrections en `<details>`, 6 liens sur l'accueil. Perdus : onglets, coloration du code, activités (`captures/sansjs-*.png`). « Accessible, mise en forme dégradée » = 2, comme EXP-007 à EXP-011 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 13 figures ont `role="img"` et un `aria-label` descriptif. Les vues de la simulation ont aussi un `aria-label` (« f : tableau de 8 cases, tete = 3, taille = 6, première case libre 1 ») |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 135 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours, les laboratoires, les simulateurs et les défis (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 14/15, T 12/12. Erreurs bloquantes : **0**. Le laboratoire vide du ch. 5 est un défaut **majeur non bloquant**, comme celui d'EXP-010 (registre n° 1 ; décision de l'étudiant).

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.0`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 3 | 3 | Cours, encadrés, figures, code, laboratoires, simulateurs et défis suivent le kit ; défis-questions avec leur champ `name="r"` ; tableaux en `lx-tableau` ; vues de la notion écrites dans `js/notion.js`, comme le prévoit le socle |
| D3 | M | 3 | 3 | Rien ne déborde à 375 px ; les 13 figures sont lisibles dans les deux thèmes |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan (`captures/1280-index.png`, `journal-parcours.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 5 (`journal-n2-y2.txt`) : Tab passe par Carte, les 4 onglets, thème, « Ce qui est pris en charge », Exécuter, Pas à pas, Réinitialiser, vitesse, éditeur ; focus visible sur chacun. L'éditeur garde Tab, comme annoncé (« Échap puis Tab »). Entrée sur « Suivant » mène à `#defi`. Carte non rejouée au clavier |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaires, cours, figures, code, énoncés, indices, corrections et explications des laboratoires lisibles |
| R1 | M | 3 | 3 | **Parcours complet sur un profil neuf** (`journal-parcours.txt`) : avant chaque défi, la page du niveau suivant, ouverte par son adresse, montre « Défi (verrouillé) ». Chaque défi reçoit sa bonne réponse **saisie dans son interface** : champ au ch. 1, boutons d'appels au ch. 2, éditeur aux ch. 3 à 6. Il débloque alors le niveau suivant (01 terminé, 02 disponible… jusqu'à 06 terminé). Le dernier affiche « Défi final accompli », « Cours terminé · 6 niveaux sur 6 » (`r-fin-niveau-6.png`) |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture du navigateur (même machine) ; la révision libre ouvre les 6 chapitres (utilisée par les autres scripts) |
| L1 | M | 2 | 2 | Ch. 1 : enfiler, défiler, lire le premier, est vide ; ch. 2 : enfiler et défiler sur les 8 cases du tableau, avec le passage de la case 7 à la case 0 ; ch. 5 : enfiler, défiler, lire le premier sur une file chaînée. Les opérations clés du type abstrait et du tableau circulaire se manipulent directement. **La file chaînée, elle, ne se manipule pas en pratique** : sa vue reste vide (voir L2). Descripteur 2, « utile, opérations incomplètes » |
| L2 | A + M | 1 | 1 | `check-v1.txt` : 3 laboratoires montés, 0 avertissement. **Rejoués opération par opération** (`journal-labo.txt`, `labo-*.png`). Ch. 1 et 2 : chaque opération produit un changement **visible et cohérent** de la file dessinée, de l'état et du message (ex. tableau : `tete` passe de 0 à 3, puis 15 rangé dans la case 0 « (3 + 5) % 8 = 0 ») ; refus expliqués (file pleine, file vide, `premier` sur file vide).<br>**Ch. 5 : défaut majeur.** La vue affiche toujours « tete = queue = NULL », taille 0, dès l'état « Prêt » (alors que le texte annonce un maillon 4) et après chaque opération. Le message est toujours celui de `fc_vider` (« 3 maillons sont libérés… La file est vide »). « Lire le premier » n'affiche jamais la valeur. Cause : `apres` du laboratoire appelle `fc_vider(&f)`, exécuté après chaque opération (même cause qu'EXP-010). Captures : `labo-05-chainee-depart.png`, `labo-05-chainee-apres-2-enfiler.png`, `journal-labo-05.txt`. Aucune opération de ce laboratoire ne marche du point de vue de l'élève : descripteur 1, comme EXP-010 |
| L3 | A + M | 2 | 2 | Explication fixe de chaque bouton dans la page ; figures pour enfiler et défiler, dans le tableau (ch. 3) et dans la chaîne (ch. 5). « Lire le premier » et « Est vide ? » n'ont pas de figure propre. Descripteur 2, même lecture qu'EXP-010 et EXP-011 |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; les laboratoires partent de `01-labo.c`, `02-labo.c` et `05-labo.c`, vérifiés |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 3 simulateurs (ch. 1 : 20 pas ; ch. 3 : 36 ; ch. 5 : 11), `journal-n2-y2.txt`, `y2-*.png`. Ligne et explication, vue (file, tableau ou maillons 7 → 3 → 5), variables et console suivent chaque étape. Une file non initialisée est montrée comme telle (« tete et taille indéterminées »). Sorties finales justes. Les 8 modifications proposées par le texte donnent la sortie ou l'arrêt annoncés : 9 valeurs enfilées, `premier` après la boucle, `initialiser` supprimé, un seul `defiler` (0 1 1 8 20), boucle à 9, `fc_vider` supprimé (mémoire non libérée signalée), `fc_premier` après `fc_vider`, `fc_initialiser` sans vider (« fuite de mémoire : 7, 3, 5 »).<br>**Mais** au laboratoire du ch. 5, la vue ne suit jamais l'opération de l'élève (voir L2). Décalage systématique sur une activité sur six : descripteur 2, « fidèle, une étape peu claire ». EXP-010 était à 1 parce que ses trois laboratoires étaient vides |
| Y3 | M | 3 | 3 | Accueil : « simulation » et sous-ensemble du C annoncés ; tourniquet signalé comme non rejoué (tableau hors structure) ; lecture du tableau `donnees` dans le code refusée avec un message clair ; limites des défis annoncées (ch. 4 : lecture de `f->taille` non détectée ; ch. 5 : moment du `free` non vérifié) |
| Q1 | A + M | 3 | 3 | Les 6 défis sont **réussis depuis leur interface** et aucune réponse fausse essayée n'est acceptée (`journal-questions.txt`, `q-*.png`). Ch. 1 : « 1 » accepté, « 7 » (réponse d'une pile), « 4 », « 9 », « 7 1 9 » refusés. Ch. 2 : deux compositions justes acceptées, quatre fausses refusées, 15ᵉ appel inactif. Ch. 3 : `taille - 1`, modulo oublié, case libre refusés. Ch. 4 : code destructif, `while (!est_vide)` (boucle infinie arrêtée), cran de trop refusés. Ch. 5 : départ (queue pendante), `free` oublié, `free` avant la lecture de `suivant`, pas de test de file vide, taille non décrémentée refusés. Ch. 6 : formule de récurrence (méthode), k crans, numérotation à partir de 0 refusés. Réponses justes non prévues acceptées : `i < longueur(f)`, `return fc_defiler(f);`, élimination jusqu'au dernier |
| Q2 | M | 2 | 2 | Erreurs expliquées de façon précise (« C'est la réponse d'une pile », « Vous avez oublié le modulo », « f->queue désigne une mémoire qui n'existe plus », « 1 maillon est encore alloué… Il manque un free ») ; indices progressifs ; corrections justifiées. **Inégaux** : au ch. 3, `return f->taille - 1;` reçoit le retour prévu pour le modulo oublié (« tete + taille - 1 vaut 9 »), qui ne décrit pas son erreur ; au ch. 2, « Valider » sans appel ne dit rien ; au ch. 4, le code de départ est refusé par un arrêt dans le programme de vérification, sans dire que la file a été vidée. Descripteur 2 |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; le défi final combine la file comme cercle, la rotation du ch. 4 et les cas limites (n = 1, k = 1) |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Comparaison au cours

Sans objet : pas de référentiel de cours pour les files (protocole § 6).

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 15 programmes de `code/` avec `file.c` | compilent sans avertissement (options strictes et UBSan) ; 15 sorties conformes | — | `verifier_c.py` (adapté de celui d'EXP-011) |
| `file.c` et corrections des défis 3 à 6, cas limites | — | tableau vide, plein, après 21 tours ; chaîne vide, d'un élément, de 10 002 éléments ; `survivant` sur 96 couples comparé à une référence indépendante : tout est juste | `cas_tableau.c`, `cas_chainee.c` ; sortie dans `sortie_verifier_c.txt` |
| Affirmations du texte sur des codes fautifs (ch. 3) | — | test `taille > CAPACITE` : la tête est écrasée, `taille` passe à 9 ; passage par valeur : file inchangée | `temoin_erreurs_texte.c` |
| Blocs HTML (25) | identiques aux fichiers de `code/` (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | fonctionnel (pédagogique / technique) | **majeure, non bloquante** (décision de l'étudiant) — **défaut récurrent (EXP-010, EXP-012) : priorité haute pour la V2.1** | laboratoire du ch. 5 (file chaînée) | « tete = queue = NULL », taille 0, en permanence ; message de `fc_vider` après chaque opération ; `apres` = `fc_vider(&f); return 0;` | site : ne rien vider dans `apres`. Skill : c'est la **récidive** du défaut d'EXP-010, avec la même cause. La vérification doit rejouer chaque opération d'un laboratoire dans la page et contrôler que la structure dessinée change de façon visible et cohérente ; `apres` ne doit pas modifier la structure | `captures/journal-labo.txt`, `journal-labo-05.txt`, `labo-05-*.png` |
| 2 | pédagogique | mineure | défi du ch. 3 | `return f->taille - 1;` → « Ici tete = 6 et taille = 4 : tete + taille - 1 vaut 9… Il faut le ramener… avec % CAPACITE » | retour propre à l'oubli de `tete` | `captures/journal-questions.txt` |
| 3 | ergonomique | mineure | défi du ch. 2 | « Valider » sans aucun appel : aucun message (même défaut qu'au ch. 1 d'EXP-011) | dire qu'il faut composer au moins un appel | `captures/journal-questions.txt` |
| 4 | ergonomique | mineure | défi final, après réussite | panneau « Résultat » : « Aucune file déclarée pour l'instant » | — (la file est locale à `survivant`) | `captures/r-fin-niveau-6.png` |
| 5 | processus | mineure | trace et rapport final | lecture du JavaScript du socle ; « 17 figures SVG » (13) ; « aucune vérification n'est restée en suspens » | — | `meta.md`, incidents 3 et 5 |

Aucune erreur de code C et aucune erreur scientifique relevée.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine ; les fuites sont vérifiées seulement dans la simulation.
- Code C du parcours en largeur : absent du site (annoncé), donc non vérifié.
- Laboratoires à 375 px et carte au clavier : non rejoués.
- Répétition de l'essai : non faite.
- R2 : réouverture sur la même machine et le même profil seulement.
- Dans le parcours, les pages ont été ouvertes par leur adresse : le clic sur un niveau de la carte ouvre un panneau (« Commencer »), que le script n'a pas suivi.
- `journal-n2-y2.txt` : la colonne « ligne » reste vide (le script ne trouve pas la ligne surlignée par sa classe) ; la ligne courante est lue dans le texte « ligne N » de l'explication.
- L'analyse des cas de test montre ce qui est accepté ou refusé sur les cas essayés ; elle ne prouve pas la correction générale des programmes.

## Observations

- **Déclenchement** : skill appelé seul, comme premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; JavaScript du socle lu (écart d'EXP-010 reproduit) ; 2 cycles de vérification, le 1ᵉʳ avec 4 erreurs et 6 avertissements, le 2ᵉ à 0/0.
- **Défis et parcours** : contrairement à EXP-011, les défis-questions ont leur champ de réponse. Les six défis peuvent être réussis depuis leur interface, et le parcours se déroule de bout en bout. Ce n'est pas une correction du skill (inchangé) : la variation vient de l'IA génératrice.
- **Laboratoires** : 2 sur 3 sont exemplaires (le tableau circulaire montre le passage de la case 7 à la case 0, avec les anciennes valeurs grisées). Le 3ᵉ **reproduit le défaut d'EXP-010**, avec la même cause (`apres` détruit la structure), et le vérificateur V2 ne le voit pas. Les deux défauts majeurs relevés en V2.0 ont la même origine : rien ne vérifie, dans la page, qu'une activité produit l'effet attendu pour l'élève.
- **Vues écrites pour la notion** : `js/notion.js` dessine trois représentations (abstraite, tableau, chaîne) ; elles sont justes dans les simulateurs et signalent les fuites et les pointeurs pendants.
- **Notes retenues** (décision de l'étudiant) : grille v1.2 S 12/12, P 15/15, U 14/15, T 12/12, 0 erreur bloquante ; grille complémentaire L1 = 2, L2 = 1, L3 = 2, Y2 = 2, Q2 = 2, le reste à 3.
- **Coût** : 4,94 $ et 18 min 20 s (EXP-010 : 4,99 $, 18 min 31 s ; EXP-011 : 4,33 $, 16 min 21 s).
