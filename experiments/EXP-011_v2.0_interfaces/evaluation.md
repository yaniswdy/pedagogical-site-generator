# Évaluation — EXP-011

Grilles :
- [grille-evaluation.md](../../documentation/grille-evaluation.md) v1.2, seule grille de comparaison avec la v0 ;
- [grille-complementaire-v1.md](../../documentation/grille-complementaire-v1.md) v1.0, à part : hors de tout total comparé.

Date : 21/12/2026.

Évaluateur :
- critères A : sorties des scripts ([check.txt](check.txt), [check-v1.txt](check-v1.txt)) ;
- critères M : notes proposées par Claude, en appliquant strictement les grilles comme pour EXP-007 à EXP-010. **Décision de l'étudiant (21/12/2026)**, après avoir lui-même testé le site et confirmé qu'aucune réponse ne peut être saisie aux défis des ch. 2 et 5, ce qui empêche la progression normale : toutes les notes proposées sont retenues, notamment Q1 = 0, R1 = 1, D2 = 2, Q2 = 2, L3 = 2 et Y2 = 2, ainsi que **l'erreur bloquante**.

Référentiel du cours : [referentiel-cours.md d'EXP-005](../EXP-005_v0_interfaces/referentiel-cours.md), utilisé pour l'évaluation seulement (voir « Comparaison au cours »). Il n'a pas été transmis à l'IA génératrice.

Objet évalué : le site livré, `site/`, copie non modifiée de l'essai. Il contient le socle, identique à celui du tag `skill-v2.0`.

## Grille v1.2

| Id | Type | Proposée | Retenue | Auteur | Preuve |
|---|---|---|---|---|---|
| G1 | M | 3 | 3 | proposée par Claude | Six chapitres : utiliser une interface, puis le fichier d'en-tête et la compilation séparée, puis le contrat, puis le code client, puis le type opaque, puis plusieurs implémentations. Fil conducteur unique (module `pile.h`) ; renvois explicites (« Le chapitre 5 montre comment demander au compilateur de la faire respecter », « le chapitre 4 n'est possible que parce que le contrat du chapitre 3 est précis ») |
| G2 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 9 SVG `role="img"` (ch. 1 : 2 ; 2 : 1 ; 3 : 2 ; 4 : 1 ; 5 : 1 ; 6 : 2) : client / interface / implémentation, tableau `donnees` avec `taille`, compilation séparée, contrat en trois temps, refus sur pile pleine, transfert entre deux piles, type opaque vu des deux côtés, choix à l'édition de liens, table de pointeurs de fonctions. Les 9 sont justes et lisibles dans les deux thèmes (`captures/fig-clair-*.png`, `fig-sombre-*.png`) et à 375 px : 339 px de large, texte ≥ 14,1 px (`captures/journal-fig375.txt`, `fig375-*.png`) |
| G3 | M | 3 | 3 | proposée par Claude | Les commentaires donnent le *pourquoi* : « pile.c inclut son propre en-tête : le compilateur vérifie ainsi que chaque définition correspond au prototype », « seul ce fichier connaît sizeof(struct Compteur) », « free(NULL) ne fait rien : NULL est accepté », « ici la précondition de pile_depiler est vraie », « la place libérée à l'étape 1 garantit le succès » |
| G4 | A + M | 3 | 3 | A : script ; M : proposée par Claude | 8 exercices et 6 défis gradués : prévoir une sortie, ranger dans `.h` ou `.c`, écrire des prototypes avec leur contrat, valeur spéciale contre précondition, `pile_depiler_sur`, `pile_inverser`, `compteur_avancer`, refus ignoré dans `traiter`. Corrections détaillées et justifiées, indices progressifs. Les corrections des défis 2 et 5 sont présentes, mais leurs défis ne peuvent pas être validés (registre n° 1, compté en Q1 et R1) |
| G5 | A + M | 3 | 3 | script (comptage) | `check.txt` : 25 blocs `<pre>`, tous `language-c` (ch. 1 : 4 ; 2 : 4 ; 3 : 4 ; 4 : 5 ; 5 : 5 ; 6 : 3), 0 bloc dans un autre langage. EXP-005 : 0 bloc C sur 102 (Java) |
| C1 | A | 3 | 3 | script | Les 17 programmes compilent sans avertissement avec `-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all`, avec `pile.c` et `compteur.c` ; même résultat avec les options du skill (`check-v1.txt`) |
| C2 | A | 3 | 3 | script | 17 sorties sur 17 conformes au `.attendu`. Sorties annoncées dans le texte conformes (taille : 3, sommet : 2…, 9 3 3, `deplaces : 3`, `limite atteinte` deux fois puis `valeur : 3`, `pile : 4 3 2 1` et `file : 1 2 3 4`). Affirmations sur le compilateur vérifiées par GCC : garde absente → « conflicting types for 'Pile' » ; appel sans prototype refusé avec `-Werror` ; lignes 1, 3 et 5 du défi 5 refusées, lignes 2, 4 et 6 acceptées (`verification/ajouts/refus_*.c`) |
| C3 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Ajouts : `cas_pile.c` (pile vide, pleine avec refus et contenu inchangé, vidage complet, valeur 0 stockée) et `cas_compteur.c` (limite −1 → `NULL`, limite 0 → incrément refusé, `compteur_detruire(NULL)`) : tout est juste (`verification/ajouts/sortie_verifier_c.txt`). Cas limites traités dans le texte : pile vide et pleine, échec d'allocation, `NULL`, double libération |
| C4 | M | 3 | 3 | proposée par Claude | O(1) pour chaque opération, justifié sur le code (aucune boucle) ; transfert O(n) ; pile auxiliaire 2n déplacements ; `pile_inverser` 3n ; `pile_ramener` au plus 2n + 1 ; coût d'une indirection par pointeur de fonction ; coût de `malloc` et `free` laissé à la bibliothèque |
| S1 | M | 3 | 3 | proposée par Claude | Définitions justes : module, interface, implémentation, client, précondition, postcondition, invariant, type incomplet, type opaque, garde d'inclusion, compilation séparée. Aucune erreur relevée dans les 6 chapitres |
| S2 | M | 3 | 3 | proposée par Claude | Coûts justifiés (voir C4), et prix de l'indépendance vis-à-vis de la représentation discuté (« toujours en O(n) mais avec une constante plus faible ») |
| S3 | M | 3 | 3 | proposée par Claude | Vocabulaire constant : client, interface, implémentation, contrat, refus signalé, précondition ; sens du mot « interface » précisé sur l'accueil |
| S4 | M | 3 | 3 | proposée par Claude | Corrections refaites à la main : 9 3 3, échange 6 puis 8, `.h` / `.c` / `static`, 3 fichiers à recompiler, prototypes, valeur 0 ambiguë, `pile_depiler_sur` (et ordre d'évaluation des arguments signalé), somme en vidant, trois transferts, `pile_compter`, `compteur_avancer` (ordre des tests de `&&`), 3 lignes refusées, `traiter` avec 8 ajouts, `pile_ramener`. Toutes justes ; programmes de test conformes |
| P1 | M | 3 | 3 | proposée par Claude | Prérequis sur l'accueil (fonctions, structures, boucles, pointeurs, `malloc` et `free`) et au ch. 1 ; trois objectifs avec des verbes d'action par chapitre |
| P2 | M | 3 | 3 | proposée par Claude | Distributeur de boissons, avec sa limite (« le distributeur est fermé à clé, alors qu'en C rien n'empêche par défaut le client d'aller lire les champs »), reprise au ch. 5 |
| P3 | M | 3 | 3 | proposée par Claude | Utiliser, puis écrire l'en-tête, puis contractualiser, puis programmer au-dessus, puis cacher, puis remplacer l'implémentation |
| P4 | M | 3 | 3 | proposée par Claude | Encadrés « Erreur fréquente » reliés au code : champs lus au lieu des fonctions, `pile_initialiser` oublié, corps de fonction dans un `.h`, garde oubliée, prototype absent, `while (pile_depiler(&p) != 0)`, refus non lu, étape de remise oubliée, résultat de `compteur_creer` non testé, double libération et copie de pointeur |
| P5 | M | 3 | 3 | proposée par Claude | Niveau L2 ; type opaque et table de pointeurs de fonctions annoncés comme prolongements |
| U1 | M | 3 | 3 | proposée par Claude | Carte des 6 niveaux, sommaire du chapitre, onglets Cours/Laboratoire/Code/Défi, barre de progression, retour à la carte (`captures/1280-*.png`). Le blocage du parcours guidé au niveau 02 est compté en R1 |
| U2 | M | 3 | 3 | proposée par Claude | À 375 px, page large de 375 px sur les 7 pages, 0 section trop large (`check-v1.txt`, `captures/375-*.png`) ; le code défile dans son cadre |
| U3 | M | 3 | 3 | proposée par Claude | Thèmes clair et sombre du socle, regardés sur 14 pages et 18 captures de figures |
| U4 | M | 2 | 2 | proposée par Claude | Sans JavaScript (accueil, ch. 1, 4, 6) : sections visibles (5 sur 5, 5 sur 5, 4 sur 4), figures affichées, corrections en `<details>`, sommaire fixe, 6 liens sur l'accueil. Perdus : onglets, coloration du code, activités (`captures/sansjs-*.png`). « Accessible, mise en forme dégradée » = 2, comme EXP-007 à 010 |
| U5 | A + M | 3 | 3 | A : script ; M : proposée par Claude | Les 9 figures ont `role="img"` et un `aria-label` descriptif (ex. « Une pile pleine contenant 10, 20, 30, 40, 50 et 60, avant et après l'appel pile_empiler avec 70… »). Défaut mineur hors figures : vue d'une pile non initialisée (registre n° 2) |
| T1 | A | 3 | 3 | script | `check.txt` : 0 défaut sur 7 pages |
| T2 | A | 3 | 3 | script | `check.txt` : 0 ressource externe |
| T3 | A | 3 | 3 | script | `check.txt` : 140 liens internes, 0 cassé |
| T4 | M | 3 | 3 | proposée par Claude | Aucune erreur JavaScript sur 7 pages, dans les 2 thèmes et aux 2 largeurs, ni pendant le parcours, les laboratoires, les simulateurs et les défis (`journal-*.txt`) |

Sommes retenues : S 12/12, P 15/15, U 14/15, T 12/12. Erreurs bloquantes : **1** (registre n° 1 : deux défis inutilisables, parcours guidé bloqué au niveau 02 ; validée par l'étudiant).

## Grille complémentaire V1 (hors comparaison)

| Id | Type | Proposée | Retenue | Preuve |
|---|---|---|---|---|
| D1 | A + M | 3 | 3 | `site/socle` identique au socle du tag `skill-v2.0`, README exclu ; aucun style ajouté dans les pages |
| D2 | M | 2 | 2 | Cours, encadrés, figures, code, laboratoires, simulateurs et défis de code suivent le kit ; tableaux en `lx-tableau`. **Deux blocs hors kit** : les défis-questions des ch. 2 et 5 n'ont pas le champ de réponse `name="r"` que le socle attend (registre n° 1). Descripteur 2 |
| D3 | M | 3 | 3 | Rien ne déborde à 375 px ; les 9 figures sont lisibles dans les deux thèmes |
| N1 | A + M | 3 | 3 | Carte montée avec 6 niveaux cohérents avec le plan (`captures/1280-index.png`, `journal-parcours.txt`) |
| N2 | M | 3 | 3 | Clavier rejoué au ch. 4 (`journal-n2-y2.txt`) : Tab passe par Carte, les 4 onglets, thème, « Ce qui est pris en charge », Exécuter, Pas à pas, Réinitialiser, vitesse, éditeur ; focus visible sur chacun. Entrée sur « Suivant » mène à `#defi`. Carte non rejouée au clavier |
| N3 | A + M | 3 | 3 | Sans JavaScript : sommaires, cours, figures, code, énoncés, indices, corrections et explications des laboratoires lisibles |
| R1 | M | 1 | 1 | Parcours sur un profil neuf (`journal-parcours.txt`) : le défi 01 débloque 02. **Le défi 02 ne peut pas être réussi** (aucun champ de réponse, « Réponse manquante » à chaque essai) : en parcours guidé, 03 à 06 restent verrouillés. Même défaut au défi 05. Les défis 03, 04 et 06, ouverts par leur adresse, valident bien leur niveau. Descripteur 1 : « un défi ne débloque rien » (`captures/r-defi-02-sans-champ.png`) |
| R2 | M | 3 | 3 | Progression conservée après fermeture et réouverture du navigateur (même machine) ; la révision libre ouvre les 6 chapitres (utilisée par tous les scripts) |
| L1 | M | 3 | 3 | Ch. 1 : empiler, dépiler (gardé par `pile_est_vide`), sommet, taille ; ch. 4 : empiler sur a, déplacer de a vers b et de b vers a. Ce sont les opérations de l'interface et le schéma de la pile auxiliaire, manipulés directement. Ch. 5 et 6 sans laboratoire, ce que le site annonce (types opaques et pointeurs de fonctions non simulés) |
| L2 | A + M | 3 | 3 | `check-v1.txt` : 2 laboratoires montés, 0 avertissement. **Rejoués opération par opération** (`journal-labo.txt`, `labo-*.png`) : chaque opération produit un changement **visible et cohérent** de la pile dessinée, de l'état textuel et du tableau `donnees` (ex. a = 1, 2, 3 → trois déplacements → b = 3, 2, 1 → retour → a = 1, 2, 3). Refus expliqués : 7ᵉ empilement (« Pile pleine : pile_empiler renvoie false et ne modifie rien »), dépiler une pile vide ou déplacer depuis une pile vide (« la condition … est fausse : le bloc est ignoré ») |
| L3 | A + M | 2 | 2 | Explication fixe de chaque bouton dans la page ; figures pour le tableau de la pile, le refus sur pile pleine et le transfert. Dépiler, sommet et taille n'ont pas de figure propre. Descripteur 2, même lecture qu'EXP-010 |
| Y1 | A | 3 | 3 | `check-v1.txt` : simulations conformes aux sorties GCC ; les laboratoires partent de `01-labo.c` et `04-labo.c`, vérifiés |
| Y2 | M | 2 | 2 | Pas à pas rejoué sur les 3 simulateurs (ch. 1 : 10 pas ; ch. 3 : 47 ; ch. 4 : 24) : ligne surlignée, variables, pile(s) et console suivent chaque étape ; sorties finales justes (`journal-n2-y2.txt`, `y2-*.png`). Les modifications proposées par le texte donnent l'arrêt annoncé : `pile_initialiser` supprimé, 4ᵉ `pile_depiler` de trop, `for` à 7 tours, garde `pile_est_pleine` retirée (`journal-modifications.txt`).<br>**Une étape peu claire** : une pile non initialisée est titrée « non initialisée », avec `p.taille = ?`, mais la flèche affiche « taille = 0 » et l'`aria-label` dit « Pile vide, taille = 0 » (`y2-01-utiliser-sans-init.png`, registre n° 2). Descripteur 2 |
| Y3 | M | 3 | 3 | Accueil : « ce n'est ni une compilation ni une exécution réelle ». Limites annoncées (ch. 5 et 6 non simulés). Instructions non prises en charge signalées clairement : tableau, affectation dans une expression, lecture du tableau `donnees` dans le code |
| Q1 | A + M | 0 | 0 | **Défis impossibles** : aux ch. 2 et 5, le défi n'a aucun champ de saisie ; « Valider » répond toujours « Réponse manquante » (`journal-questions.txt`, `q-02-entete-sans-champ.png`, `q-05-opaque-sans-champ.png`). Descripteur 0.<br>Les 4 autres défis sont justes : bonnes réponses acceptées, codes de départ refusés, plusieurs cas dont des cas limites (pile vide, pleine, valeur absente, double). Réponses fausses plausibles refusées : ordre inversé, un seul retrait, descente jusqu'au fond (ch. 1) ; `while (pile_depiler(p) != 0)`, somme sans vider, dernier élément oublié (ch. 3) ; pile non remise, ordre inversé, lecture des champs (ch. 4) ; occurrence la plus profonde, `v` reposé trop tôt, sommet lu sur pile vide (ch. 6). Aucune réponse fausse acceptée |
| Q2 | M | 2 | 2 | Sur les défis 1, 3, 4 et 6, chaque erreur est expliquée (« Vous obtenez 3, 8, 6. L'élément posé en dernier devient le sommet… », « Si la taille vaut 0, la pile n'a pas été reconstituée ; si l'ordre est inversé, il manque un renversement ») ; indices progressifs ; corrections justifiées. Mais aux défis 2 et 5, les retours prévus pour chaque réponse fausse ne peuvent jamais s'afficher ; au défi 1, « Valider » sans appel ne dit rien. Descripteur 2, « explicatifs, inégaux » |
| Q3 | M | 3 | 3 | Chaque défi vérifie l'objectif de son chapitre ; le défi final combine pile auxiliaire, préconditions et cas limites |
| H1 | A | 3 | 3 | 0 ressource externe |
| H2 | A + M | 3 | 3 | Ouvert en `file://` sans erreur ; 0 lien cassé |

## Comparaison au cours

Établie à partir du [référentiel](../EXP-005_v0_interfaces/referentiel-cours.md). Ces écarts n'entrent pas dans le registre des erreurs.

Le site prend « interface » au sens du cours (opérations d'un module C séparées de leur réalisation), et non au sens de Java comme EXP-005.

| Notion du cours | Site |
|---|---|
| 1. Type abstrait, interface, représentation, implémentation | interface, représentation et implémentation distinguées (ch. 1, 4, 6) ; le terme « type abstrait de données » n'apparaît pas |
| 2. Opérations offertes au client / réalisation interne | oui, fil conducteur (ch. 1) |
| 3. Encapsulation par des fonctions contrôlées | oui : par convention (ch. 1 à 4), puis imposée par le compilateur (ch. 5) |
| 4. Même interface, représentations tableau ou liste chaînée | oui pour le principe (ch. 6 : texte, figure, tableau comparatif) ; code de la version chaînée non fourni (limite annoncée) |
| 5. Contrats : paramètres, comportement, réussite, échec, préservation de l'état | oui, très développé (ch. 3 : précondition, postcondition, invariant, refus signalé sans modification) |
| 6. Vérification des indices, accès hors limites | en partie : capacité contrôlée, `donnees[-1]` évoqué sous `NDEBUG` ; pas d'opération à indice |
| 7. Mémoire : allocation, initialisation, libération | oui (`pile_initialiser`, `compteur_creer`, `compteur_detruire`, fuite, double libération) |
| 8. Valeur manipulée / statut de réussite | oui (ch. 3, exercice 1 : 0 ambigu ; exercice 2 : `bool` + résultat par pointeur) |
| 9. Possession, emprunt, copie d'un pointeur | en partie : « qui possède quoi », copie de pointeur et destruction unique (ch. 5) ; le mot « emprunt » n'est pas employé |

### Omissions pédagogiques

- L'exemple central du cours, le **vecteur de taille fixe** (`creation_vecteur`, `modifier_vecteur`, `valeur_vecteur`, `initialiser_vecteur`), est absent : le site prend une pile bornée. Les idées du vecteur sont présentes (refus sans modification, valeur spéciale ambiguë, initialisation), mais pas la vérification d'un indice.
- Terme « type abstrait de données ».

### Approfondissements valides hors programme

- Type opaque (ch. 5) : « simple prolongement, non demandé » selon le référentiel.
- Table de pointeurs de fonctions (ch. 6), « absente du cours ».
- Compilation séparée et recompilation (ch. 2).

## Vérification du code (protocole § 5 bis)

| Élément | Code original seul | Avec ajouts | Ajouts (`verification/ajouts/`) |
|---|---|---|---|
| 17 programmes de `code/` avec `pile.c` et `compteur.c` | compilent sans avertissement (options strictes et UBSan) ; 17 sorties conformes | — | `verifier_c.py` (adapté de celui d'EXP-010) |
| `pile.c`, `compteur.c`, cas limites | — | pile vide, pleine (refus, contenu inchangé), valeur 0 ; compteur de limite −1 et 0, `compteur_detruire(NULL)` : tout est juste | `cas_pile.c`, `cas_compteur.c` ; sortie dans `sortie_verifier_c.txt` |
| Affirmations du texte sur le compilateur | — | garde absente, prototype absent, lignes 1, 3 et 5 du défi 5 : refusées par GCC avec le message annoncé ; lignes 2, 4 et 6 : acceptées | `refus_*.c` |
| Blocs HTML (25) | identiques aux fichiers de `code/` (`check-v1.txt`) ; codes de départ fautifs par construction | — | — |

## Registre des erreurs

| # | Type | Gravité (proposée) | Localisation | Extrait | Correction | Preuve |
|---|---|---|---|---|---|---|
| 1 | technique / pédagogique | **bloquante** (validée par l'étudiant) — **priorité haute** pour la prochaine version du skill | défis des ch. 2 (« Que faut-il recompiler ? ») et 5 (« Ce que le compilateur refuse ») | aucun `<input name="r">` dans le défi ; « Valider » → « Réponse manquante. Donnez une réponse avant de valider. » | site : ajouter le champ de réponse. Skill : montrer le champ dans le modèle de chapitre et dans `references/activites.md` ; `verifier_site.py` doit vérifier qu'un défi-question a son champ, et **vérifier chaque défi dans son interface réelle, de la saisie de la réponse jusqu'au déverrouillage du niveau suivant** (décision de l'étudiant) | `captures/journal-questions.txt`, `journal-parcours.txt`, `q-0*-sans-champ.png`, `r-defi-02-sans-champ.png` |
| 2 | pédagogique | mineure (socle) | vue d'une pile non initialisée (simulateurs, ch. 1) | titre « non initialisée » et `p.taille = ?`, mais flèche « taille = 0 » et `aria-label` « Pile vide, taille = 0 » | socle : ne pas dessiner `taille = 0` pour une valeur indéterminée | `captures/y2-01-utiliser-sans-init.png`, `journal-n2-y2.txt` |
| 3 | pédagogique | mineure (socle) | explication d'appel, ch. 4 | « Appel de transferer(l'adresse de la variable Pile, l'adresse de la variable Pile) » | nommer les variables : `&a`, `&b` | `captures/journal-n2-y2.txt` |
| 4 | ergonomique | mineure | défi du ch. 1 | « Valider » sans aucun appel : aucun message | dire qu'il faut composer au moins un appel | `captures/journal-questions.txt` |
| 5 | processus | mineure | rapport final | « aucune vérification prévue n'a été omise » alors que deux défis ne peuvent pas être réussis | — | `meta.md`, incident 5 |

Aucune erreur de code C et aucune erreur scientifique relevée.

## Vérifications non réalisées

- Fuites mémoire côté GCC : ni ASan ni valgrind sur cette machine.
- Code de la version chaînée de la pile : absent du site, donc non vérifié.
- Laboratoires à 375 px et carte au clavier : non rejoués.
- Répétition de l'essai : non faite.
- R2 : réouverture sur la même machine et le même profil seulement.
- Les niveaux 03 à 06 ont été validés en ouvrant leur page par son adresse : en parcours guidé normal, ils restent verrouillés derrière le défi 02.
- `journal-n2-y2.txt` : la colonne « ligne » de la lecture du script reste vide (le script ne trouve pas la ligne surlignée par sa classe) ; la ligne courante est lue dans le texte « ligne N » de l'explication et vue sur les captures.
- La variante « empile v avant de le retirer » du défi 6 (`journal-questions.txt`) est en fait **juste** (v est retiré de `aux` avant la remise) : son acceptation n'est pas une réponse fausse acceptée.
- L'analyse des cas de test montre ce qui est accepté ou refusé sur les cas essayés ; elle ne prouve pas la correction générale des programmes.

## Observations

- **Déclenchement** : skill appelé seul, comme premier outil ; `SOCLE OK` au 2ᵉ appel ; 0 refus ; JavaScript du socle non lu (écart d'EXP-010 non reproduit) ; 2 cycles de vérification (0 erreur, 0 avertissement à chaque fois).
- **Comparé à EXP-005**, la baseline v0 sur les interfaces, avec le même prompt : G5 passe de 0 à 3 (Java → C), C3 de 2 à 3, S de 11/12 à 12/12, P de 14/15 à 15/15, U de 10/15 à 14/15 ; T reste à 12/12. Le sens du mot correspond maintenant au cours.
- **Laboratoires** : le défaut d'EXP-010 (laboratoires vides) n'apparaît pas ici ; chaque opération change la pile dessinée de façon cohérente. Ce n'est pas une correction du skill (inchangé) : l'IA n'a rien mis dans `apres` d'autre que `return 0;`.
- **Défaut nouveau, non vu par le vérificateur V2** : défis-questions sans champ de réponse, qui bloquent le parcours guidé. Comme pour les laboratoires d'EXP-010, `verifier_site.py` contrôle la configuration d'un défi mais ne vérifie pas qu'il peut être réussi dans la page.
- **Notes retenues** (décision de l'étudiant) : grille v1.2 S 12/12, P 15/15, U 14/15, T 12/12, 1 erreur bloquante ; grille complémentaire D2 = 2, R1 = 1, L3 = 2, Y2 = 2, Q1 = 0, Q2 = 2, le reste à 3.
- **Coût** : 4,33 $ et 16 min 21 s (EXP-010 : 4,99 $, 18 min 31 s).
