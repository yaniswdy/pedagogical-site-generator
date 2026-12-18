# Synthèse de la baseline v0

18/12/2026, validée par l'étudiant le même jour. Cinq essais **sans skill**, dans les mêmes conditions (ADR-005 et ADR-007), évalués avec la [grille v1.2](grille-evaluation.md). Notes manuelles proposées par Claude, retenues par l'étudiant. Données : [experiments/](../experiments/README.md).

## 1. En bref

- Sans skill, l'IA produit déjà un bon contenu : définitions justes, code qui fonctionne, exercices corrigés et gradués.
- Elle échoue régulièrement sur trois points : le **langage C**, l'**ergonomie** (mobile, contrastes, usage sans JavaScript) et le **contrôle du rendu réel** du site.
- L'apport attendu du skill v1 est donc surtout un cadre et des vérifications, plus que du contenu scientifique.

## 2. Résultats

| Essai | Notion | G1 à G4 (/12) | G5 (/3) | C (/12) | S (/12) | P (/15) | U (/15) | T (/12) | Erreurs bloquantes |
|---|---|---|---|---|---|---|---|---|---|
| EXP-001 | piles | 12 | 1 | 12 | 12 | 14 | 11 | 10 | 0 |
| EXP-002 | listes chaînées | 12 | 2 | 12 | 12 | 14 | 9 | 12 | 0 |
| EXP-003 | récursivité | 12 | 1 | 12 | 12 | 14 | 9 | 12 | 0 |
| EXP-004 | arbres binaires de recherche | 9 | 1 | 11 | 11 | 14 | 8 | 12 | 1 |
| EXP-005 | interfaces | 12 | 0 | 11 | 11 | 14 | 10 | 12 | 0 |
| **Total** | | **57/60** | **5/15** | **58/60** | **58/60** | **70/75** | **47/75** | **58/60** | **1** |

G5 a été ajouté après EXP-003 et appliqué a posteriori aux trois premiers essais (ADR-008).

| Coût par essai | Moyenne | Étendue |
|---|---|---|
| Durée | 15 min 51 s | 13 min 20 s à 20 min 29 s |
| Tokens de sortie | environ 122 000 | 105 000 à 156 000 |
| Tarif public | 4,15 $ | 3,37 à 5,13 $ |

## 3. Forces à ne pas perdre

| Constat | Preuve |
|---|---|
| Plan progressif et code commenté | G1 et G3 à 3 dans les cinq essais |
| Code qui compile et sorties conformes à l'annonce | C1 et C2 à 3 dans les cinq essais |
| Définitions, vocabulaire et corrections justes | S1, S3 et S4 à 3 dans les cinq essais |
| Objectifs, gradation, erreurs fréquentes, niveau L2 | P1, P3, P4 et P5 à 3 dans les cinq essais ; 64 exercices corrigés au total |
| HTML bien formé, aucune ressource externe, liens valides | T1, T2 et T3 à 3 dans les cinq essais |

Le skill v1 peut difficilement améliorer ces critères, déjà au maximum. Il doit surtout ne pas les dégrader.

## 4. Défauts

19 erreurs inscrites aux registres : 12 ergonomiques, 2 techniques, 2 de code, 2 scientifiques, 1 pédagogique. Gravité : 1 bloquante, 9 majeures, 9 mineures.

### Défauts récurrents

| Défaut | Essais touchés | Détail |
|---|---|---|
| Langage C non respecté | 5 sur 5 | 74 blocs en C sur 306 (24 %) ; C majoritaire dans EXP-002 seulement |
| Débordement horizontal sur mobile | 5 sur 5 | de 1 page (EXP-004) à 8 pages sur 9 (EXP-005) ; blocs de code, tableaux, schémas |
| Contrastes sous 4,5:1 | 3 sur 5, et 2 à confirmer | textes concernés dans EXP-003 à EXP-005 (étiquettes, résumés des corrections, boutons) ; dans EXP-001 et EXP-002, couleurs d'encadrés sous le seuil, usage pour du texte non vérifié |
| Limites des analogies absentes, mal posées ou tardives | 5 sur 5 | P2 à 2 partout |
| Contenu perdu sans JavaScript | 5 sur 5 | quiz et animations ; plus grave dans EXP-002 (menu, code en onglets) et EXP-004 (figures) |

### Défauts ponctuels

| Défaut | Essai | Gravité |
|---|---|---|
| 59 figures jamais dessinées, sans message d'erreur | EXP-004 | bloquante |
| Simulateur inopérant (identifiant en double) | EXP-001 | majeure |
| Cas limite de code faux (`INT_MIN` ; octet 255 lu comme -1) | EXP-004, EXP-005 | mineure |
| Imprécision scientifique isolée | EXP-004, EXP-005 | mineure |

**Cause commune probable des deux défauts d'affichage** : dans les cinq essais, l'IA n'a pas regardé son site dans un navigateur. Elle l'a signalé elle-même à chaque fois.

### Cas d'EXP-005

Le mot « interfaces », seul, a été compris comme « interfaces du langage Java ». Le site est correct, mais inutilisable pour le cours visé. Seule G5 le montre : **les totaux ne se lisent jamais sans G5**.

## 5. Exigences pour le skill v1

Les notions d'EXP-004 et d'EXP-005 doivent rester **inédites** pour la comparaison finale (protocole §6). Les exigences ci-dessous s'appuient donc uniquement sur le cahier des charges et sur EXP-001 à EXP-003. EXP-004 et EXP-005 les confirment, sans en ajouter. Le skill ne doit rien contenir de propre aux arbres ou aux interfaces (NF4).

| # | Exigence | Origine | Critère visé |
|---|---|---|---|
| 1 | Écrire tout le contenu en C et déclarer le langage de chaque bloc | F2, ADR-008 ; EXP-001 à 003 | G5 |
| 2 | Compiler et exécuter chaque exemple, cas limites compris | F6 ; permissions gênantes dans EXP-002 | C1 à C3 |
| 3 | Écrire les figures essentielles en SVG dans le HTML, avec un texte alternatif | F5 ; EXP-002, EXP-003 | G2, U4, U5 |
| 4 | Écrire le menu, le code et les corrections dans le HTML ; le JavaScript ne fait qu'ajouter du confort | NF2 ; EXP-002, EXP-003 | U4 |
| 5 | Fournir une feuille de style commune : aucun débordement à 375 px, contrastes d'au moins 4,5:1 | NF2 ; EXP-001 à 003 | U2, U3 |
| 6 | Vérifier le site avant de le livrer : identifiants uniques, liens, figures présentes, langage des blocs | NF3 ; EXP-001 | T, G2, G5 |
| 7 | Indiquer où chaque analogie cesse d'être valable | EXP-001 à 003 | P2 |
| 8 | Réagir à une notion ambiguë | F7 | G5, S |

**Deux points tranchés par l'étudiant** ([ADR-009](decisions/ADR-009-cadrage-skill-v1.md))

1. **Notion ambiguë (exigence 8)** : poser la question quand un dialogue est possible ; sinon, choisir le sens compatible avec un cours de C et l'annoncer sur la page d'accueil.
2. **Exécution du code (exigence 2)** : un script Python du skill compile et exécute les exemples, sans changer les permissions des essais. À tester avant le premier essai v1.

## 6. Objectifs proposés pour la v1

Mesurés sur les piles, les listes chaînées et la récursivité, avec le même prompt et les mêmes conditions.

| Critère | v0 (EXP-001 / 002 / 003) | Objectif v1 |
|---|---|---|
| G5 | 1 / 2 / 1 | 3 |
| U2 | 1 / 1 / 1 | au moins 2 |
| U3 | 2 / 2 / 1 | au moins 2 |
| U4 | 2 / 1 / 2 | au moins 2 |
| P2 | 2 / 2 / 2 | 3 |
| T4 | 1 / 3 / 3 | 3 |
| G1 à G4, C, S, autres P et T | presque tous à 3 | aucune baisse |
| Erreurs bloquantes | 0 / 0 / 0 | 0 |

## 7. Limites

- **Un seul essai par notion** : la variabilité entre deux générations n'est pas mesurée. Un écart d'un point ne s'interprète pas.
- **Notions réservées déjà consultées** : les résultats v0 des arbres binaires de recherche et des interfaces sont connus avant la conception du skill. La comparaison finale sur ces deux notions ne sera donc pas à l'aveugle, malgré les précautions de la section 5 ([ADR-009](decisions/ADR-009-cadrage-skill-v1.md)). Les files et les tables de hachage n'ont jamais été générées.
- **Évaluateur** : les notes manuelles sont proposées par Claude, qui appartient à la même famille de modèles que le générateur. L'étudiant les a toutes retenues telles quelles.
- **Grille saturée** : beaucoup de critères sont déjà à 3, donc une amélioration du contenu ne s'y verrait pas.
- **Contrôles devenus plus stricts** : les figures n'ont été regardées une par une que dans EXP-005. Dans EXP-002 et EXP-004, seule leur présence à l'écran a été comptée. Un défaut de dessin a donc pu passer inaperçu dans les quatre premiers essais.
- **T4 ne voit que la console** : un échec silencieux, comme celui d'EXP-004, se note en G2.
