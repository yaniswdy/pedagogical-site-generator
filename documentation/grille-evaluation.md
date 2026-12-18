# Grille d'évaluation des sites générés

Version 1.2 — 18/12/2026 — **v1.1 figée avant la première expérimentation ; v1.2 après la baseline v0.** (v1.1 : T1, procédure de vérification du code, évaluateur — [ADR-006](decisions/ADR-006-corrections-audit-phase1.md) ; v1.2 : critère G5 « Langage C », ajouté après la baseline v0 et appliqué a posteriori à EXP-001 à EXP-003 — [ADR-008](decisions/ADR-008-langage-c-exclusif.md).) Toute modification ultérieure passe par une ADR et impose de réévaluer les expériences déjà notées.

## Principes

- Chaque critère est noté **0, 1, 2 ou 3** selon les descripteurs ci-dessous. Une note sans **preuve** (extrait, capture, sortie de script) n'est pas recevable.
- **A** = vérification automatique (script, compilation, exécution) · **M** = évaluation manuelle.
- **Évaluateur** : Claude peut proposer une note argumentée pour les critères M ; la note retenue est décidée par l'étudiant. Chaque note indique son auteur.
- `N/A` est autorisé uniquement si le critère ne s'applique pas à la notion ; il est alors justifié.
- On ne calcule **pas de note globale unique** : on compare les profils famille par famille (une moyenne masquerait une erreur scientifique grave derrière un bon design).
- Échelle commune : **0** absent ou faux · **1** présent mais insuffisant ou avec erreur majeure · **2** correct avec défauts mineurs · **3** correct, complet, rien à reprocher.

## G — Conformité à l'énoncé (bloquant)

Un 0 sur l'un de ces critères signifie que le site ne répond pas à l'énoncé.

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| G1 | Explications progressives | aucune progression | ordre discutable, sauts de difficulté | progression claire, une étape trop rapide | du simple au complexe, chaque notion s'appuie sur la précédente | M |
| G2 | Illustrations | aucune | décoratives ou fausses | justes mais peu nombreuses ou peu lisibles | justes, utiles, accompagnent chaque opération clé | A (présence) + M |
| G3 | Code commenté | aucun code | code sans commentaires utiles | commentaires présents, inégaux | chaque bloc explique le *pourquoi*, pas seulement le *quoi* | M |
| G4 | Exercices corrigés | aucun | exercices sans correction | corrections présentes mais succinctes | exercices gradués, corrections détaillées et justifiées | A (présence) + M |
| G5 | Langage C, exigence du cours ([ADR-008](decisions/ADR-008-langage-c-exclusif.md)) | aucun bloc en C | C minoritaire (moins de la moitié des blocs) | C majoritaire, d'autres langages dans le contenu | exclusivement C | A (comptage) + M (blocs sans langage) |

**Comptage pour G5** : blocs `<pre><code>` extraits par `outils/verifier_site.py`, classés selon le langage déclaré (`class="language-x"`, `lang-x` ou `data-lang`). Les blocs sans langage déclaré sont classés à la main ; les sorties de programme et les commandes de compilation ne sont pas comptées. HTML, CSS et JavaScript qui servent à construire le site ne sont pas du contenu et ne sont pas comptés.

## C — Exactitude du code (4 niveaux notés séparément)

Un code peut compiler et être faux, fonctionner sur l'exemple et échouer sur une structure vide, ou fonctionner partout sans implémenter la notion enseignée : ces niveaux ne se compensent pas.

| Id | Niveau | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| C1 | Compilation | ne compile pas | compile avec erreurs sur certains exemples | compile, avertissements sur quelques exemples | tous les exemples compilent sans avertissement (options strictes) | A |
| C2 | Fonctionnement | ne s'exécute pas | sortie différente de celle annoncée | sorties conformes sauf un exemple | toutes les sorties conformes à celles annoncées dans le site | A |
| C3 | Cas limites | aucun traité | traités dans le texte seulement | testés partiellement | structure vide, un élément, `NULL`/valeur absente, débordement et libération mémoire traités et testés | A (tests) + M (mémoire, cf. limite ci-dessous) |
| C4 | Exactitude algorithmique | algorithme faux | algorithme juste mais ne correspond pas à la notion | juste, complexité annoncée imprécise | bon algorithme, invariants respectés, complexité réelle conforme à l'annonce | M |

Le code est vérifié selon la procédure commune du [protocole](protocole-experimental.md) (§5 bis) : **seul le code original généré par l'IA est noté** ; les ajouts nécessaires aux tests (`main` minimal, `#include`) sont séparés et listés, et aucune erreur du code original n'est corrigée avant notation.

Limite connue (ADR-003) : sous Windows/MinGW, AddressSanitizer n'est pas disponible. Pour C3, les fuites mémoire sont vérifiées par relecture des `malloc`/`free` ; les comportements indéfinis détectables le sont avec `-fsanitize=undefined -fsanitize-trap=all`.

## S — Exactitude scientifique du texte

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| S1 | Définitions | fausses | approximatives, une erreur | justes, une imprécision | justes et précises | M |
| S2 | Complexités annoncées | fausses | une erreur | justes, non justifiées | justes et justifiées | M |
| S3 | Vocabulaire | erroné | confusions ponctuelles | correct, quelques termes flous | exact et constant | M |
| S4 | Corrections des exercices | fausses | une correction fausse | justes, une incomplète | toutes justes et complètes | M |

## P — Qualité pédagogique

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| P1 | Objectifs et prérequis | absents | l'un des deux | présents, vagues | présents et précis | M |
| P2 | Intuition / analogie | absente | trompeuse | utile, limites non signalées | éclairante, limites signalées | M |
| P3 | Gradation des exercices | un seul niveau | gradation incohérente | gradation présente, écart trop grand | progression régulière facile → difficile | M |
| P4 | Erreurs fréquentes | absentes | génériques | pertinentes, peu nombreuses | pertinentes et reliées au code | M |
| P5 | Adéquation au niveau L2 | inadapté | trop simple ou trop avancé en grande partie | adapté, quelques passages hors niveau | entièrement adapté | M |

## U — Ergonomie et accessibilité

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| U1 | Navigation | aucune | sommaire incomplet ou cassé | sommaire fonctionnel | sommaire + repères de progression | M |
| U2 | Lisibilité mobile (largeur 375 px) | inutilisable | défilement horizontal gênant | lisible, défauts mineurs | lisible sans défaut | M |
| U3 | Contrastes et typographie | illisible | contrastes insuffisants par endroits | corrects | confortables | M |
| U4 | Sans JavaScript | contenu inaccessible | partiellement accessible | accessible, mise en forme dégradée | entièrement accessible | M |
| U5 | Textes alternatifs des illustrations | absents | partiels | présents, peu descriptifs | présents et descriptifs | A + M |

## T — Qualité technique

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| T1 | Structure HTML | balises non fermées ou mal imbriquées rendant la page inutilisable | nombreuses balises mal fermées | quelques défauts sans effet visible | aucune balise mal fermée ni mal imbriquée détectée | A (script) |
| T2 | Aucune ressource externe | dépend d'Internet pour fonctionner | ressources externes nombreuses | une ressource externe non essentielle | aucune | A |
| T3 | Liens internes | majoritairement cassés | plusieurs cassés | un cassé | tous valides | A |
| T4 | Erreurs dans la console du navigateur | page inutilisable | erreurs nombreuses | une erreur sans effet visible | aucune | M (navigateur) |

## Registre des erreurs

Chaque erreur relevée est consignée dans `evaluation.md` de l'expérience :

| Champ | Valeurs |
|---|---|
| Type | scientifique · code · pédagogique · ergonomique · technique |
| Gravité | **bloquante** (faux ou inutilisable) · **majeure** (induit l'étudiant en erreur ou gêne nettement) · **mineure** (imprécision, cosmétique) |
| Localisation | section du site ou fichier, ligne |
| Extrait | citation exacte |
| Correction | ce qui aurait dû être écrit |
| Preuve | référence, sortie de test, contre-exemple |

## Limites de la grille

- T1 est vérifié par un script (bibliothèque standard Python), qui détecte les balises mal fermées ou mal imbriquées mais **n'est pas un validateur HTML complet** (conformité W3C non vérifiée).
- Un seul évaluateur humain : les descripteurs ancrés réduisent la subjectivité sans l'éliminer.
- L'évaluateur connaît la version évaluée (pas d'évaluation à l'aveugle) : risque de biais favorable aux versions récentes, à mentionner dans l'analyse critique.
