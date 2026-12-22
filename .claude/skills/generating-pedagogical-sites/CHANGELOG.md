# Journal des versions du skill

Chaque règle cite son origine (protocole, ADR-009).

**Sigles**
- F, NF : cahier des charges.
- DA, CA, PE, LA, SI, TE : spécifications V1.
- v0-1 à v0-8 : exigences de la synthèse de la baseline v0.
- K : contradictions tranchées des spécifications V1.

Les expériences EXP-004 et EXP-005 ne sont l'origine d'aucune règle.

## 2.1.0 — 22/12/2026, version corrective après EXP-010 à EXP-013 (non encore testée en génération)

Origine : défauts constatés jusqu'à EXP-013 ; demande de l'étudiant du 22/12/2026. La V2.0 reste le tag `skill-v2.0`. Aucune nouvelle activité, aucune dépendance ; design, carte et moteur accepté inchangés.

**Socle**

| Changement | Où | Origine |
|---|---|---|
| Laboratoire : la vue, l'état et le journal montrent le programme **avant** `apres`. La fin du programme est toujours rejouée et peut faire refuser une opération, mais libérer la mémoire ne vide plus le dessin | `js/activites.js` | EXP-010 (3 laboratoires), EXP-012 ch. 5 |
| Question sans champ `name="r"` : un champ texte est ajouté | `js/activites.js` | EXP-011 (2 défis), EXP-013 (7 questions, parcours bloqué au niveau 1) |
| « Valider » sans aucun appel : message au lieu d'un bouton inactif | `js/activites.js` | EXP-011 à 013 |
| Réussite d'un code : « Vérifié sur N essais : cela ne prouve pas que le code est juste dans tous les cas » | `js/activites.js` | EXP-010, EXP-013 |
| Vue de la notion cachée si le programme ne cite aucun type de la notion et que le dessin reste celui du repos ; aucune vue pour une question sans programme | `js/vues.js`, `js/simulateur.js`, `js/activites.js`, `css/pages.css` | EXP-012, EXP-013 |
| Pile déclarée mais non initialisée : « taille = ? » et « non initialisée », au lieu de « Pile vide, taille = 0 » | `js/vues.js` | EXP-011 |
| Explication d'un appel : « l'adresse de a » au lieu de « l'adresse de la variable Pile » | `js/moteur.js` | EXP-011 |
| Titre du chapitre : il passe à la ligne sous 860 px et ne déborde plus sur le bouton de thème | `css/pages.css` | EXP-013 ch. 2 ; aussi présent, non relevé, dans EXP-009, 010 et 012 |

**`verifier_site.py`**

| Changement | Origine |
|---|---|
| Chaque laboratoire est manipulé dans la page : erreur si la structure change en mémoire sans changement visible, ou si le dessin de départ n'est pas l'état du programme ; avertissement si seul l'état chiffré change | EXP-010, EXP-012 |
| Chaque exercice et défi reçoit dans la page des réponses fausses, puis celle de la correction, avec ses champs et ses boutons | EXP-011, EXP-013 |
| Parcours guidé complet depuis la carte, sur un profil vide, sans révision libre ni ouverture par adresse ; niveau suivant contrôlé fermé avant la réussite | EXP-011, EXP-013 |
| `contreExemples` : obligatoires pour un défi « code à écrire », même sans `exigences` ; solutions fausses à refuser ; erreur si l'un est accepté ou refusé avant toute exécution | EXP-009, EXP-010 |
| Avertissement si le message de réussite cite une fonction que rien n'oblige à utiliser ; avertissement si une vue ne change à aucune étape | EXP-012, EXP-013 |
| Erreur si le titre recouvre le bouton de thème à 375 px | EXP-013 |
| Quatre pages à la fois, un profil par page, 75 s au plus par essai et un seul second essai si le navigateur ne répond pas ; un fichier du profil encore verrouillé n'arrête plus le script | évaluation d'EXP-013 (PermissionError) |

**Textes et modèle** : champ de réponse dans le modèle de chapitre et `activites.md` ; rôle de `apres` ; effet visible de chaque opération ; cas limites des deux côtés d'une propriété ; `aide` d'un cas sans affirmer la faute commise ; ligne « parcours guidé » à contrôler (SKILL.md § 6). Le rappel qu'aucun de ces contrôles ne prouve la correction générale d'un algorithme est étendu aux contre-exemples.

**Tests** : `tests/skill/tester_regressions.py` (nouveau : EXP-009 à 013 sur copies temporaires, avant et après correction) ; `tester_skill.py` et `tester_activites.mjs` complétés. Résultats dans le journal de bord.

**Limites** : l'effet visible contrôlé est un changement du dessin, pas sa justesse ; les solutions fausses essayées sont celles que fournit l'auteur du site ; une erreur du message d'aide se juge à la relecture.

## 2.0.0 — 21/12/2026, perfectionnement après EXP-007 à EXP-009 (non encore testée en génération)

Origine : défauts des trois essais V1.1, plan `documentation/synthese-v1-et-plan-v2.md` (repères A1 à G1), validé par l'étudiant le 21/12/2026, qui autorise des modifications ciblées du **socle**, limitées aux défauts constatés. La V1.1 reste le tag `skill-v1.1`. Direction artistique, carte, animations, thèmes et affichage sur ordinateur inchangés : captures à 1280 et 1440 px identiques au pixel près avant et après la CSS (18 pages, copies des sites d'EXP-007 à 009).

**Socle**

| Changement | Où | Origine |
|---|---|---|
| Sous 860 px, les grilles `.lx-article` et `.lx-toc` prennent une colonne `minmax(0, 1fr)` ; le code en ligne peut passer à la ligne ; la barre de sections garde « (lu) » (texte masqué positionné) dans son cadre | `css/pages.css` | A1, A3 : EXP-007 à 009, débordement à 375 px (1/24, 7/28 et 3/26 sections, jusqu'à 577 px ; deux sections d'EXP-009 seulement après lecture des précédentes). Causes mesurées : colonne implicite des grilles et « (lu) » hors de la barre ; l'hypothèse `.lx-course` du plan était fausse |
| Classe `.lx-tableau` : cadre où un tableau large défile | `css/pages.css` | A2 : EXP-008 `#comparaison` (383 px), EXP-009 `#cout` |
| Pointeur vers une zone rendue par `free` : « (libérée) » au lieu de « (perdu) » ; notes de `malloc` et `free` reformulées (« la zone n° X ») | `js/moteur.js`, `js/vues.js` | C1, C2 : EXP-007 à 009 |
| La vue `pile` nomme son compteur avec le champ de la notion (`taille`…) au lieu de « sommet » | `js/vues.js`, `js/pages.js` | C3 : EXP-007, convention du cours différente de celle de la vue |
| Analyse de la **forme** d'un programme (`Moteur.forme`) : appels de la fonction à elle-même et leur caractère terminal, boucles, `malloc`, `free`, fonctions appelées | `js/moteur.js` | D1 : EXP-009, défi du ch. 5 qui acceptait une solution juste mais non terminale (Q1 = 1) |
| Défi « code à écrire » : options `fonction`, `exigences` (`recursive`, `terminale`, `sans-boucle`, `sans-allocation`, `appelle:x`, `n-appelle-pas:x`), contrôlées après les cas, refus avec la ligne et la raison ; `Socle.Defi.examiner` | `js/activites.js` | D1 |
| Le sommaire statique d'un chapitre est retiré une fois le sommaire du socle construit (s'il y a une erreur avant, il reste) | `js/parcours.js` | F1 : EXP-007 à 009, U4 = 2 (sans JavaScript, pas de sommaire du chapitre) |

**Scripts**

| Changement | Où | Origine |
|---|---|---|
| Erreur pour un `<table>` hors de `div.lx-tableau` | `verifier_site.py` | A2 |
| Chaque chapitre rechargé dans un cadre de 375 px (Edge sans fenêtre ne descend pas sous 496 px), sections parcourues dans l'ordre avec la progression ; erreur si la page s'élargit, avec l'élément en cause ; défilements internes comptés ; avertissement si un contenu est coupé ; NON VÉRIFIÉ si la largeur réelle n'est pas 375 px ; délai de 30 s par page | `verifier_site.py` | A4 : les trois débordements n'avaient été vus qu'à l'évaluation |
| Avertissements géométriques sur les figures : texte hors du cadre ou de sa boîte, étiquettes superposées, trait ou pointe de flèche sur une étiquette ; traits recouverts par une forme pleine ignorés ; `data-libre` pour exclure un élément | `verifier_site.py` | B1 : EXP-007 à 009, étiquettes recouvertes |
| Défis : erreur si la correction viole les `exigences` ou si un `contreExemples` est accepté ; avertissement si un contre-exemple échoue déjà sur les cas, ou si l'énoncé impose une méthode sans `exigences` | `verifier_site.py` | D1 |
| Erreur si le sommaire statique manque ou si ses liens diffèrent des sections | `verifier_site.py` | F1 |

**Textes et modèles**

| Changement | Où | Origine |
|---|---|---|
| Règle « Outils » : Read, Grep, Glob, Write et Edit (dans `<site>/` seulement) ; Bash seulement pour `python -X utf8 <script>`, une commande par appel ; pas de capture d'écran ; fichiers JavaScript du socle à ne pas lire | SKILL.md | G1 : EXP-007 (1 refus), EXP-008 (4), EXP-009 (1), suivis d'une autre forme |
| Règle « Refus de permission » : aucune relance, sous aucune forme ni avec aucun outil ; refus noté au rapport ; aucune exception | SKILL.md, verification.md (rapport) | G1 |
| Tableau dans `.lx-tableau` ; aucune largeur fixe ; comportement à 375 px | pages.md, modèle de chapitre | A1 à A3 |
| Règles de lisibilité des figures ; avertissements à examiner ; `data-libre` exceptionnel, jamais pour masquer un défaut, justifié au rapport | pages.md, pedagogie.md, modèle | B1 |
| Exigences de méthode et contre-exemples ; limites de l'analyse (forme seulement, pas de preuve ; récursion croisée non reconnue ; code refusé par le moteur ; efficacité non jugée) ; contrainte d'énoncé vérifiée ou annoncée « non vérifiée » ; explication de réussite sans affirmation non vérifiée | activites.md, pedagogie.md, SKILL.md § 6, modèle, `socle/README.md` | D1 |
| Liste de cohérence (dénombrements, noms des figures, sorties, vocabulaire des vues, affirmations couvertes par un cas ou une exigence), reportée dans le rapport | verification.md, SKILL.md § 6 et § 7 | E1 : EXP-007 (« cinq opérations » pour six, S1 = 2), EXP-009 (explication non vérifiée) |
| Sommaire statique `nav.lx-toc-statique` | modèle de chapitre, pages.md | F1 |
| Pointeur `{ vers, perdu, libere }` ; vocabulaire des vues identique au cours ; contrôle de la vue par relecture, sans capture | activites.md | C1, C3, G1 |

**Tests**
- `tests/socle/tester_moteur.mjs` : 13 tests de forme (conformes, contre-exemples justes selon GCC mais interdits, limite de la récursion croisée).
- `tests/socle/tester_activites.mjs` : 6 tests d'exigences dans la page, dont le cas d'EXP-009.
- `tests/socle/tester_parcours.mjs` : un seul sommaire avec JavaScript ; sommaire statique lisible et juste sans JavaScript.
- `tests/skill/tester_skill.py` : défauts injectés (tableau, 375 px, contenu coupé, trois défauts de figure, quatre de défi, trois de sommaire), deux situations voulues non signalées, contrôles des textes et du modèle. Site d'essai complété (tableau dans son cadre, défi avec exigence et contre-exemples, sommaires statiques).
- Correction trouvée par ces tests : référence à une variable inexistante dans le correctif C1 de `moteur.js` (pointeur vers une zone détruite).

**Non-régression finale** (21/12/2026) : cinq suites sans échec (moteur 144, activités 83, parcours 77, carte 36, skill 44) ; `comparer.py` sans régression (seul écart stable : `cours-sombre` à 600 px, voulu par A1) ; thème sombre à 768 et 860 px sans débordement ; scripts conformes dans l'environnement isolé des essais. Détail : journal de bord.

Non changé : carte, animations, thèmes, polices, grilles d'évaluation, protocole, permissions expérimentales. Non traité : contrôle automatique des noms de fonctions des figures (E1, point 2 du plan), coloration du code sans JavaScript.

## 1.1.0 — 21/12/2026, correction ciblée après EXP-006 (non encore testée en génération)

Origine : EXP-006, erreur bloquante n° 1 ; demande de l'étudiant du 21/12/2026. La V1.0 reste le commit `0f8fbf0`.

| Changement | Où | Origine |
|---|---|---|
| Scripts Python lancés avec l'outil Bash, une commande `python -X utf8 …` par appel, jamais avec PowerShell ni enchaînée à d'autres commandes | SKILL.md, règles permanentes | EXP-006 : `preparer.py` lancé avec PowerShell, refusé deux fois (seul `Bash(python:*)` est autorisé, ADR-007) |
| Règle sur les refus reformulée : une commande refusée ne se relance pas sous une autre forme ni avec un autre outil | SKILL.md, règles permanentes | demande de l'étudiant (respecter les refus sans les contourner) |
| Préparation du dossier avancée en étape 2, avant la lecture des références et l'écriture de tout fichier ; le plan devient l'étape 3 | SKILL.md § 2 et § 3, tableau des références | EXP-006 : 15 min et 4,13 $ dépensés pour un site sans socle |
| `preparer.py` contrôle la copie (chaque fichier du socle présent, à la même taille ; `index.html` et `site.js` ; chaque fichier du socle chargé par les modèles de pages, ce qui détecte aussi un socle source incomplet) et termine par `SOCLE OK`, ou sort en erreur avec `SOCLE ABSENT OU INCOMPLET` | `scripts/preparer.py` | demande de l'étudiant (vérifier le socle immédiatement) |
| Arrêt propre si la préparation est refusée, échoue ou n'affiche pas `SOCLE OK` : aucun fichier écrit, rapport court avec la commande et l'action attendue de l'utilisateur | SKILL.md § 2 | demande de l'étudiant (ne pas consommer de tokens inutilement) |
| Correction d'un exercice « code à écrire » : elle reprend les `#include` du code de départ, car la vérification la rejoue telle quelle | `references/activites.md` | EXP-006 (copie avec socle, hors note) : 18 corrections refusées par la sonde. Diagnostic : le défaut est dans le site ; la consigne était ambiguë ; le site d'essai du skill suivait déjà cette convention |
| Message de la sonde : une correction refusée pour un `#include` manquant indique quoi corriger | `scripts/verifier_site.py` | même origine |
| Tests : `SOCLE OK` affiché ; défaut injecté « correction sans les #include du code de départ » détecté | `tests/skill/tester_skill.py` (23 vérifications, 0 échec ; socle incomplet testé sur une copie temporaire du skill) | — |

Non changé : socle et design system, grilles, autres règles.

## 1.0.0 — 21/12/2026, première version, avant le premier essai V1

| Règle | Où | Origine |
|---|---|---|
| Entrée : notion, niveau L2 par défaut, documents facultatifs | SKILL.md | F1 ; demande de l'étudiant du 21/12/2026 |
| Refus argumenté hors informatique ; question ou sens annoncé si la notion est ambiguë | SKILL.md § 1 | F7, v0-8, ADR-009 § 1 |
| Sortie `<slug>/` autonome, hors ligne, publiable sur GitHub Pages | SKILL.md, pages.md | F3, NF3, TE1, TE2 |
| Contenus de programmation en C uniquement | SKILL.md, pedagogie.md | F2, PE3, ADR-008, v0-1 |
| Socle copié tel quel, jamais modifié ni redessiné | SKILL.md, `preparer.py` | TE3, TE5, K2, DA1 à DA7 |
| Aucun cours ni simulateur complet propre à une notion dans le skill | SKILL.md | NF4, K2 |
| 3 à 10 chapitres, défi par chapitre, défi final, progression | pedagogie.md, pages.md | CA2, CA3, CA8 |
| Noyau obligatoire : les 8 parties de F4, réparties sur le site sans répétition par chapitre ; autres parties selon la pertinence | pedagogie.md | F4, PE2, K3 (décision de l'étudiant du 21/12/2026) |
| Analogies avec leur limite | pedagogie.md, verification.md | v0-7 |
| Figures SVG dans le HTML, texte alternatif, couleurs du thème | pages.md | F5, K5, v0-3, DA5 |
| Contenu essentiel lisible sans JavaScript ; laboratoire avec équivalent fixe | SKILL.md, pages.md | NF2, TE4, K6, v0-4 |
| Code C compilé et exécuté par GCC via un script Python, sans changer les permissions | `verifier_c.py`, verification.md | F6, NF1, v0-2, ADR-007, ADR-009 § 2 |
| Code affiché relié à un fichier vérifié ; programmes complets téléchargeables | pages.md, `verifier_site.py` | F6, PE4 |
| Activités limitées aux capacités du moteur ; instruction non prise en charge refusée et signalée | activites.md | SI6, décision de l'étudiant (étape 5 de la phase 3) |
| Simulation jamais présentée comme une compilation | SKILL.md, verification.md | SI8 |
| Laboratoires, simulateurs et défis rejoués par le moteur ; cohérence avec GCC contrôlée | activites.md, `verifier_site.py` | LA1, LA2, SI1 à SI7, X1 |
| Indices progressifs, retours explicatifs, corrections détaillées | pedagogie.md, activites.md | PE6, SI7 |
| Barème : les essais faux ne coûtent rien ; déverrouillage par la réussite seule | activites.md (socle) | décision de l'étudiant du 21/12/2026 |
| Vérification du site avant livraison : identifiants, liens, figures, langage des blocs | `verifier_site.py` | NF3, v0-6 |
| Pas de `eval` ni de `new Function` | SKILL.md, `verifier_site.py` | décision de l'étudiant (phase 3) |
| Navigateur lancé depuis Python pour vérifier le site local, dans les permissions de l'essai ; refus ou absence signalés sans contournement | `verifier_site.py`, SKILL.md | décision de l'étudiant du 21/12/2026 |
| 3 cycles de correction au plus, puis erreurs restantes rapportées | SKILL.md | décision de l'étudiant du 21/12/2026 (limiter la consommation) |
| Vérification indisponible signalée ; aucun résultat inventé ; aucun contournement | SKILL.md, verification.md | ADR-009 § 2 ; demande de l'étudiant du 21/12/2026 |
| Quelques cas de test ne prouvent pas la correction d'un algorithme | SKILL.md, verification.md | NF1 ; demande de l'étudiant (étape 7) |
