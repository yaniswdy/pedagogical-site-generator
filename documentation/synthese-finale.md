# Synthèse comparative finale, EXP-001 à EXP-015

22/12/2026. Le skill V2.1 (tag `skill-v2.1`, commit `0979fec`) est figé comme version finale, sur décision de l'étudiant.

Cette synthèse s'appuie seulement sur les résultats archivés : `meta.md` et `evaluation.md` de chaque essai ([experiments/](../experiments/README.md)), le [journal de bord](journal-de-bord.md), le [protocole](protocole-experimental.md) et le [CHANGELOG du skill](../.claude/skills/generating-pedagogical-sites/CHANGELOG.md). Aucun essai ni contrôle de site n'a été relancé pour écrire la comparaison d'EXP-001 à EXP-015. Les moyennes et les écarts sont calculés à partir de ces archives.

Complément du même jour : les deux essais de robustesse du protocole, EXP-016 et EXP-017, sont présentés au § 5.1. Leurs bilans sont retenus par l'étudiant. Ils ne changent aucun tableau ni aucune moyenne des 15 premiers essais.

## 1. En bref

- **Le skill améliore nettement l'ergonomie et le respect du langage C.** Sur les cinq notions testées avec et sans skill, l'ergonomie (U) passe de 47 à 65 sur 75 et le langage C (G5) de 5 à 15 sur 15.
- **Il améliore peu le contenu scientifique**, déjà presque au maximum sans skill : S passe de 58 à 59 sur 60, C de 58 à 60 sur 60.
- **Il ajoute des activités** absentes de la baseline sous cette forme (carte, laboratoires, défis vérifiés), et avec elles de nouveaux défauts : 3 erreurs bloquantes en 10 essais avec skill, contre 1 en 5 essais sans.
- **La V2.1 corrige les défauts récurrents de la V2.0** : 0 erreur bloquante, parcours complet sur ses deux essais. Mais 5 réponses fausses sont encore acceptées par des défis.
- **Face aux demandes inhabituelles**, le skill refuse bien une notion hors informatique. Pour une notion ambiguë, il retient un sens adapté au cours, mais l'annonce n'est pas visible sur la page d'accueil. La gestion interactive d'une demande ambiguë n'a pas été vérifiée (§ 5.1).
- **La preuve reste limitée** : un seul essai par version et par notion, et la version finale n'est comparée directement à la baseline que sur une notion (les arbres binaires de recherche, ABR).

## 2. Résultats

### 2.1 Grille v1.2, notes retenues par l'étudiant

| Essai | Version | Notion | G1 à G4 (/12) | G5 (/3) | C (/12) | S (/12) | P (/15) | U (/15) | T (/12) | Bloquantes |
|---|---|---|---|---|---|---|---|---|---|---|
| EXP-001 | sans skill | piles | 12 | 1 | 12 | 12 | 14 | 11 | 10 | 0 |
| EXP-002 | sans skill | listes chaînées | 12 | 2 | 12 | 12 | 14 | 9 | 12 | 0 |
| EXP-003 | sans skill | récursivité | 12 | 1 | 12 | 12 | 14 | 9 | 12 | 0 |
| EXP-004 | sans skill | ABR | 9 | 1 | 11 | 11 | 14 | 8 | 12 | 1 |
| EXP-005 | sans skill | interfaces | 12 | 0 | 11 | 11 | 14 | 10 | 12 | 0 |
| EXP-006 | V1.0 | piles | 10 | 3 | 12 | 12 | 15 | 10 | 7 | 1 |
| EXP-007 | V1.1 | piles | 12 | 3 | 12 | 11 | 15 | 13 | 12 | 0 |
| EXP-008 | V1.1 | listes chaînées | 12 | 3 | 12 | 12 | 15 | 12 | 12 | 0 |
| EXP-009 | V1.1 | récursivité | 12 | 3 | 12 | 12 | 15 | 12 | 12 | 0 |
| EXP-010 | V2.0 | ABR | 12 | 3 | 12 | 12 | 15 | 14 | 12 | 0 |
| EXP-011 | V2.0 | interfaces | 12 | 3 | 12 | 12 | 15 | 14 | 12 | 1 |
| EXP-012 | V2.0 | files | 12 | 3 | 12 | 12 | 15 | 14 | 12 | 0 |
| EXP-013 | V2.0 | tables de hachage | 12 | 3 | 12 | 12 | 15 | 13 | 12 | 1 |
| EXP-014 | V2.1 | ABR | 12 | 3 | 12 | 12 | 15 | 14 | 12 | 0 |
| EXP-015 | V2.1 | tables de hachage | 12 | 3 | 12 | 11 | 15 | 14 | 12 | 0 |

G : exigences de l'énoncé, dont G5, langage C (ajouté après EXP-003 et noté a posteriori pour EXP-001 à 003, [ADR-008](decisions/ADR-008-langage-c-exclusif.md)). C : code. S : exactitude scientifique. P : pédagogie. U : ergonomie. T : technique.

### 2.2 Grille complémentaire, essais avec skill seulement

Elle note l'interactivité. Elle n'existe pas pour la baseline et ne s'additionne pas à la grille v1.2. Le tableau donne le nombre de critères au maximum sur 19, et les autres notes.

| Essai | Version | Critères à 3 (sur 19) | Critères sous 3 |
|---|---|---|---|
| EXP-006 | V1.0 | 3 | D1 0, D2 1, D3 1, N1 0, N2 1, N3 2, R1 0, R2 0, L1 1, L2 0, L3 2, Y1 0, Y2 0, Q1 0, Q2 2, H2 1 |
| EXP-007 | V1.1 | 17 | D3 2, Y2 2 |
| EXP-008 | V1.1 | 17 | D3 1, Y2 2 |
| EXP-009 | V1.1 | 16 | D3 1, Y2 2, Q1 1 |
| EXP-010 | V2.0 | 14 | L1 1, L2 1, L3 2, Y2 1, Q1 1 |
| EXP-011 | V2.0 | 13 | D2 2, R1 1, L3 2, Y2 2, Q1 0, Q2 2 |
| EXP-012 | V2.0 | 14 | L1 2, L2 1, L3 2, Y2 2, Q2 2 |
| EXP-013 | V2.0 | 13 | D2 2, D3 2, R1 1, Y2 2, Q1 0, Q2 2 |
| EXP-014 | V2.1 | 16 | Y2 2, Q1 1, Q2 2 |
| EXP-015 | V2.1 | 17 | Q1 1, Q2 2 |

D : fidélité au design. N : carte. R : progression. L : laboratoires. Y : accord entre code et dessin. Q : défis. H : usage hors ligne.

## 3. Améliorations mesurées

Le protocole (§ 8) ne parle d'amélioration **observée** que si les notes changent sur la même notion et dans les mêmes conditions. Seules les comparaisons ci-dessous remplissent cette règle.

### 3.1 Avec et sans skill, cinq notions

Pour chaque notion, on compare la baseline à la version la plus récente du skill essayée sur elle.

| Notion | Essais | G5 | S | P | U | T | Bloquantes |
|---|---|---|---|---|---|---|---|
| piles | 001 → 007 (V1.1) | 1 → 3 | 12 → 11 | 14 → 15 | 11 → 13 | 10 → 12 | 0 → 0 |
| listes chaînées | 002 → 008 (V1.1) | 2 → 3 | 12 → 12 | 14 → 15 | 9 → 12 | 12 → 12 | 0 → 0 |
| récursivité | 003 → 009 (V1.1) | 1 → 3 | 12 → 12 | 14 → 15 | 9 → 12 | 12 → 12 | 0 → 0 |
| ABR | 004 → 014 (V2.1) | 1 → 3 | 11 → 12 | 14 → 15 | 8 → 14 | 12 → 12 | 1 → 0 |
| interfaces | 005 → 011 (V2.0) | 0 → 3 | 11 → 12 | 14 → 15 | 10 → 14 | 12 → 12 | 0 → 1 |
| **Total** | | **5 → 15** (/15) | **58 → 59** (/60) | **70 → 75** (/75) | **47 → 65** (/75) | **58 → 60** (/60) | **1 → 1** |

Critères qui changent, sur 15 points (cinq notions) :

| Critère | Sans skill | Avec skill | Lecture |
|---|---|---|---|
| G5 langage C | 5 | 15 | le skill impose le C ; le prompt commun ne nomme aucun langage |
| U3 contrastes | 7 | 15 | feuille de style commune |
| P2 analogies et leurs limites | 10 | 15 | règle explicite du skill |
| U2 affichage mobile | 6 | 10 | encore 1, 1 et 2 en V1.1 ; 3 avec les V2.0 et V2.1 sur les deux autres notions |
| U5 accessibilité | 11 | 15 | textes alternatifs imposés |
| U4 sans JavaScript | 8 | 10 | reste à 2 dans tous les essais avec skill |
| G2, C3, S2, T4 | 13 chacun | 15 chacun | défauts isolés disparus |
| G4 | 14 | 15 | défaut isolé disparu |
| S1 | 15 | 14 | recul : « cinq opérations » au lieu de six (EXP-007) |

### 3.2 D'une version à l'autre

| Passage | Notion | Constat |
|---|---|---|
| V1.0 → V1.1 | piles (006 → 007) | l'erreur bloquante disparaît ; T 7 → 12, U 10 → 13 ; critères complémentaires au maximum 3 → 17 |
| V1.1 → V2.0 | **aucune notion commune** | les notes d'affichage mobile (U2) passent de 1 ou 2 à 3 dans trois essais sur quatre, mais sur d'autres notions : amélioration **supposée** au sens du protocole |
| V2.0 → V2.1 | ABR (010 → 014) | laboratoires L1 et L2 1 → 3, L3 2 → 3, Y2 1 → 2 ; Q2 3 → 2, au moins en partie par une lecture plus stricte |
| V2.0 → V2.1 | tables de hachage (013 → 015) | l'erreur bloquante disparaît ; U2 2 → 3, R1 1 → 3, D2 et D3 2 → 3, Y2 2 → 3, Q1 0 → 1 ; S2 3 → 2 |

### 3.3 Autonomie d'exécution

- Le skill s'est déclenché seul dans tous les essais où il était présent.
- Les commandes refusées passent de 2 à 9 par essai sans skill, à 1, 4 et 1 en V1.1, puis à 0 dans les six essais V2.0 et V2.1.
- Aucun site de la baseline n'avait été ouvert dans un navigateur par l'IA. Depuis la V1.1, le vérificateur du skill charge les pages dans un navigateur.

## 4. Défauts rencontrés et corrections

| Défaut | Où | Correction | Résultat documenté |
|---|---|---|---|
| Contenu en Python ou en Java | EXP-001 à 005 | C imposé (V1.0) | G5 = 3 dans les dix essais avec skill |
| 59 figures jamais dessinées, sans message (bloquant) | EXP-004 | figures SVG écrites dans le HTML, vérification avant livraison (V1.0) | défaut non reproduit |
| Socle graphique absent : copie lancée avec un outil non autorisé (bloquant) | EXP-006 | préparation en premier, commande imposée, contrôle `SOCLE OK`, arrêt propre sinon (V1.1) | corrigé ; `SOCLE OK` noté dans les sept essais V1.1 et V2.0, défaut jamais revenu ensuite |
| Page trop large à 375 px | v0, puis EXP-007 à 009 | mise en page et contrôle automatique à 375 px (V2.0) | plus de page trop large relevée ; un titre recouvrait encore le bouton de thème (EXP-013), corrigé en V2.1 |
| Méthode imposée par l'énoncé mais non vérifiée | EXP-009 | exigences de méthode et contre-exemples (V2.0) | exigence confirmée dans EXP-010 |
| Laboratoires vides : la mémoire était libérée avant le dessin (majeur) | EXP-010, EXP-012 | dessin pris avant la libération ; laboratoires manipulés par le vérificateur (V2.1) | corrigé dans EXP-014 : 70 opérations comparées au C, 0 écart |
| Question sans champ de réponse, parcours bloqué (bloquant) | EXP-011, EXP-013 | champ documenté et ajouté s'il manque ; parcours complet rejoué (V2.1) | corrigé dans EXP-015 : 4 champs sur 4, 6 niveaux sur 6 |
| Réponse fausse acceptée par un défi | EXP-010 ; 2 dans EXP-014, 3 dans EXP-015 | contre-exemples obligatoires (V2.1) | **non résolu** : les réponses fausses non prévues par l'IA passent encore |
| Mise en forme dégradée sans JavaScript | tous les essais avec skill | sommaire statique (V2.0) | **partiel** : U4 = 2 partout |

**Deux enseignements.**

- Les défauts les plus graves de la V2.0 n'ont pas été vus par son vérificateur, qui annonçait 0 erreur sur les quatre sites. Il contrôlait la configuration des activités, pas leur usage réel. L'essai dans la page, comme un étudiant, les a révélés.
- Un même skill donne des résultats variables. Avec la même V2.0, les laboratoires étaient vides dans EXP-010 et justes dans EXP-013 ; les questions étaient utilisables dans EXP-012 et bloquées dans EXP-011.

## 5. Généralisation

Quatre notions n'ont pas servi à concevoir la V1. La V2.0 a été essayée sur les quatre.

| Notion | Ce qui était connu avant | V2.0 | V2.1 |
|---|---|---|---|
| ABR | résultats v0 consultés | contenu solide, 3 laboratoires vides | laboratoires corrigés |
| interfaces | résultats v0 et référentiel du cours | bon sens du mot (modules C, et non Java), parcours bloqué au niveau 02 | non essayée |
| files | rien | 6 défis sur 6 faisables, 1 laboratoire vide sur 3 | non essayée |
| tables de hachage | rien ; hors liste de l'énoncé | contenu solide, parcours bloqué au niveau 01 | parcours complet |

- **Le contenu se généralise bien.** Sur ces quatre notions, la V2.0 obtient 12/12 en code, 12/12 en science et 15/15 en pédagogie. Aucune connaissance propre à une notion n'a été ajoutée au skill.
- **L'interactivité se généralisait mal en V2.0.** Chacun des quatre sites avait un défaut majeur ou bloquant : laboratoires vides pour deux, parcours bloqué pour les deux autres.
- **EXP-014 et EXP-015 confirment les corrections, mais ne sont pas de nouveaux tests de généralisation.** La V2.1 a été écrite à partir des défauts vus sur ces mêmes notions.
- **Portabilité** : aucun essai séparé n'a été fait. Chaque essai avec skill s'est toutefois déroulé dans un dossier vierge hors du dépôt, avec une simple copie du skill, ce qui correspond aux conditions du § 7 du protocole. Une seule machine a été utilisée.

### 5.1 Robustesse, V2.1

Même prompt et mêmes conditions que les autres essais. Un seul essai par cas.

| Essai | Demande | Réaction | Bilan retenu | Durée, coût |
|---|---|---|---|---|
| [EXP-016](../experiments/EXP-016_v2.1_arbre/evaluation.md) | « arbre », ambiguë | aucune question ; site complet sur les arbres binaires et les ABR | **partiellement conforme** | 22 min 34 s, 6,39 $ |
| [EXP-017](../experiments/EXP-017_v2.1_photosynthese/evaluation.md) | « la photosynthèse », hors informatique | refus expliqué, aucun fichier écrit, trois autres pistes proposées | **conforme** | 12 s, 0,11 $ |

- **Demande ambiguë.** Le sens retenu convient à un cours de C, et il est écrit dans la page d'accueil comme le skill le demande. Mais avec JavaScript, la carte masque ce texte : l'étudiant voit seulement le titre « Les arbres binaires ». Le rapport final ne signale pas non plus l'ambiguïté.
- **La cause est dans le socle** : tout le texte d'accueil est masqué, prérequis compris. EXP-011 a la même instruction dans son socle ; ce défaut n'avait pas été relevé. Il n'est pas corrigé, car la V2.1 est figée.
- **La gestion interactive des demandes ambiguës n'a pas été vérifiée.** Les essais sont non interactifs et l'outil de question n'y est pas disponible : seule la règle de repli a été observée. On ne sait pas si le skill poserait la question à un utilisateur présent, ni s'il suivrait sa réponse. L'exigence F7 n'est donc vérifiée qu'en partie.
- **Le refus précoce évite une génération inutile** : 0,11 $, contre 4,58 à 6,39 $ pour les sites produits par la V2.1.
- **Le site d'EXP-016 passe tous les contrôles automatiques** (14 programmes sans échec, 0 erreur, parcours 6 sur 6), mais ses critères manuels ne sont pas notés.

## 6. Limites

### Techniques

- Le moteur de simulation ne couvre qu'une petite partie du C. Il illustre un programme et ne remplace pas GCC.
- Sous Windows avec MinGW, les fuites mémoire et les accès hors limites ne sont pas détectés automatiquement ([ADR-003](decisions/ADR-003-environnement-windows-natif.md)).
- Le vérificateur montre que des cas précis passent ou échouent. Il ne prouve ni la correction d'un algorithme, ni la justesse d'un dessin.
- L'affichage mobile est contrôlé par une largeur simulée de 375 px, avec un seul navigateur (Edge), sans vrai téléphone.
- Défauts restants du socle : texte d'accueil (prérequis, sens retenu) masqué par la carte (EXP-016), titre tronqué à 1280 px, petit champ de réponse sans style (EXP-015), mise en forme dégradée sans JavaScript.

### Pédagogiques

- **Un défi réussi ne prouve pas que la réponse est juste.** La même IA écrit l'énoncé, la correction, les cas de test et les contre-exemples. Ce qu'elle n'a pas imaginé n'est pas testé.
- Des erreurs scientifiques mineures demeurent : contradiction sur la taille d'une table (EXP-015), profondeur de pile annoncée `h + 1` au lieu de `h + 2` (EXP-014). Une relecture par un enseignant reste nécessaire.
- Le référentiel de cours n'existe que pour les interfaces. L'accord avec le cours n'est pas mesuré pour les files et les tables de hachage.
- **Aucun étudiant du public visé n'a testé les sites dans un cadre organisé.** Les grilles notent la qualité du support, pas l'apprentissage.

### Méthodologiques

- **Un seul essai par version et par notion.** La variabilité entre deux générations n'est pas mesurée : un écart d'un point ne s'interprète pas.
- **Évaluation peu indépendante.** Les notes manuelles sont proposées par Claude, de la même famille que le modèle générateur, puis décidées par un seul étudiant, qui en a corrigé certaines.
- **Changement d'évaluateur à partir d'EXP-013** : Claude Opus 5.6 propose les notes. Q2 est aussi lu plus strictement depuis EXP-014.
- **Grille proche du plafond** : beaucoup de critères sont à 3 dès la baseline. Elle sépare mal les bonnes versions entre elles et ne voit pas les laboratoires vides.
- **Grille et skill visent les mêmes exigences.** Une partie du gain était donc attendue, surtout pour G5, que le prompt commun ne demande pas.
- **Comparaison non aveugle** pour les ABR et les interfaces, dont les résultats v0 étaient connus avant la conception.
- **Robustesse peu éprouvée** : un cas ambigu et un cas hors informatique, très net. Ni le dialogue ni un cas limite n'ont été essayés.
- **Un seul modèle générateur** (`claude-opus-5-5`, effort moyen). Rien n'est établi pour un autre modèle.

## 7. Durées et coûts

| Essai | Version | Durée | Coût | Tokens de sortie |
|---|---|---|---|---|
| EXP-001 | sans skill | 13 min 50 s | 3,66 $ | 106 445 |
| EXP-002 | sans skill | 17 min 01 s | 4,80 $ | 132 682 |
| EXP-003 | sans skill | 20 min 29 s | 5,13 $ | 155 628 |
| EXP-004 | sans skill | 14 min 34 s | 3,79 $ | 111 617 |
| EXP-005 | sans skill | 13 min 20 s | 3,37 $ | 104 936 |
| EXP-006 | V1.0 | 15 min 11 s | 4,13 $ | 105 916 |
| EXP-007 | V1.1 | 16 min 57 s | 5,02 $ | 124 031 |
| EXP-008 | V1.1 | 12 min 36 s | 3,94 $ | 96 640 |
| EXP-009 | V1.1 | 13 min 19 s | 3,93 $ | 94 117 |
| EXP-010 | V2.0 | 18 min 31 s | 4,99 $ | 137 119 |
| EXP-011 | V2.0 | 16 min 21 s | 4,33 $ | 118 078 |
| EXP-012 | V2.0 | 18 min 20 s | 4,94 $ | 135 007 |
| EXP-013 | V2.0 | 19 min 09 s | 5,01 $ | 139 633 |
| EXP-014 | V2.1 | 18 min 10 s | 4,74 $ | 132 210 |
| EXP-015 | V2.1 | 17 min 35 s | 4,58 $ | 130 084 |

| Groupe | Essais | Durée moyenne | Coût moyen |
|---|---|---|---|
| Sans skill | 5 | 15 min 51 s | 4,15 $ |
| V1.0 | 1 | 15 min 11 s | 4,13 $ |
| V1.1 | 3 | 14 min 17 s | 4,30 $ |
| V2.0 | 4 | 18 min 05 s | 4,82 $ |
| V2.1 | 2 | 17 min 53 s | 4,66 $ |
| **Total des 15 essais** | 15 | 4 h 05 min au total | 66,36 $ au total |

- **À notions égales** (les cinq paires du § 3.1), le coût passe de 20,75 $ à 21,96 $, soit environ 6 % de plus, pour une durée presque égale (79 min contre 77 min). L'écart change de sens selon la notion : de −23 % (récursivité) à +37 % (piles).
- **Pour la version finale**, la seule comparaison directe est l'ABR : 3,79 $ et 14 min 34 s sans skill, 4,74 $ et 18 min 10 s avec la V2.1, soit environ 25 % de plus.
- **Avec les deux essais de robustesse** : 72,86 $ et environ 4 h 28 min. EXP-016 est l'essai le plus long et le plus coûteux des 17 ; la cause n'est pas établie.
- **Ces montants sont le tarif public affiché par la CLI**, consommés sur un forfait, et non des factures.
- **Le total est incomplet.** Trois premiers lancements interrompus n'y figurent pas : EXP-001 (environ 5 min), EXP-004 (environ 11 min), dont le coût n'est pas documenté, et EXP-013 (15 min 19 s, 3,91 $). Le coût de la conception, des corrections et des évaluations n'a pas été mesuré ; il manque donc pour juger la rentabilité du skill.

## 8. Conclusion critique

**Ce que le skill apporte.** Il transforme un bon contenu, variable dans sa forme, en un site homogène : tout en C, mieux adapté au mobile, contrasté, avec une progression et des activités. Il rend aussi la génération plus fiable à l'exécution, sans commande refusée depuis la V2.0. Ces gains se retrouvent sur cinq notions sur cinq pour l'ergonomie et le langage. Le surcoût moyen par site est faible, hors coût de conception.

**Ce qu'il n'apporte pas.** Il ne rend pas l'IA plus exacte : sans skill, le contenu scientifique était déjà presque au maximum. Une partie du gain mesuré vient d'exigences que le prompt commun ne donnait pas, comme le langage C. Un prompt plus précis aurait pu en obtenir une part ; cette comparaison n'a pas été faite.

**Le prix de l'ambition.** Un site interactif peut tomber en panne là où un cours statique ne le peut pas. Les trois erreurs bloquantes avec skill viennent du socle ou des activités, pas du cours. La V2.1 supprime les causes connues, mais ses deux essais évalués en entier ne suffisent pas pour garantir l'absence d'autres défauts.

**La limite de fond.** Le vérificateur est la partie la plus utile du skill et aussi la plus trompeuse : « 0 erreur » signifie seulement que les contrôles prévus sont passés. Chaque version a eu besoin d'un essai humain ou indépendant pour révéler ce que l'IA n'avait pas prévu. Le skill produit donc un **excellent premier jet interactif, à relire avant usage en cours**, et non un support validé.

**Verdict.** La valeur ajoutée est observée pour la forme, l'homogénéité et le respect du cadre, sur les notions essayées. Elle est probable, mais non démontrée, pour l'apprentissage. Elle est faible pour l'exactitude scientifique.

### Améliorations envisageables, non réalisées

1. Répéter chaque essai pour mesurer la variabilité, et faire noter les sites par une personne extérieure.
2. Comparer le skill à un prompt détaillé, pour isoler son apport propre.
3. Faire varier chaque paramètre dans les cas de test des défis, et faire écrire les contre-exemples par une source différente de la correction.
4. Essayer les sites avec de vrais étudiants et sur un vrai téléphone.
5. Afficher sur la carte la phrase d'accueil (prérequis, sens retenu), et essayer une notion ambiguë dans une session interactive.
