# Grille complémentaire V1

Version 1.0, du 21/12/2026. Figée **avant le premier essai V1** (spécifications V1, § 6).

Cette grille évalue ce que la v0 n'avait pas : design, carte, progression, laboratoires, simulation, défis, hors ligne.
- Elle **complète** la [grille v1.2](grille-evaluation.md) et ne la remplace pas. La comparaison v0 / V1 se fait **uniquement** avec la grille v1.2, qui reste inchangée.
- Ses notes n'entrent dans aucun total comparé et ne s'appliquent pas aux essais v0.
- Toute modification passe par une ADR et impose de réévaluer les essais V1 déjà notés.

## Principes

Ce sont les mêmes que ceux de la grille v1.2 :
- échelle de **0 à 3** :
  - 0 : absent ou faux ;
  - 1 : présent, mais avec un défaut majeur ;
  - 2 : correct, avec des défauts mineurs ;
  - 3 : correct et complet ;
- une note sans preuve (capture, extrait, sortie de script) n'est pas recevable ;
- **A** = vérification automatique, **M** = vérification manuelle. Pour les critères M, Claude propose et l'étudiant décide ;
- `N/A` seulement si le critère ne s'applique pas, avec justification ;
- pas de note globale : on compare famille par famille.

Les vérifications se font sur la copie du site dans le dossier de l'expérience, jamais modifiée :
- les scripts du skill (`verifier_site.py`, `verifier_c.py`), lancés **après** l'essai par l'évaluateur. Leur sortie brute va dans `check-v1.txt` ;
- une inspection manuelle dans Edge, à 1280 px et à 375 px de large, dans les deux thèmes, avec des captures.

## D — Fidélité au design system

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| D1 | Socle réutilisé tel quel | socle absent ou recréé | socle copié mais modifié | copie fidèle, styles ajoutés en conflit sur un point | copie identique au socle du tag testé, aucun style concurrent | A (comparaison de `socle/` au tag) + M |
| D2 | Composants et balisage du kit | balisage libre | kit utilisé par endroits | kit utilisé, quelques blocs hors kit | cours, encadrés, figures, code et défis suivent le kit | M |
| D3 | Lisibilité dans les deux thèmes et à 375 px | illisible | débordements ou contrastes insuffisants à plusieurs endroits | un défaut localisé | aucun débordement, figures lisibles en clair et en sombre | M (captures) |

## N — Carte et navigation

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| N1 | Carte configurée | carte absente ou vide | niveaux faux ou hors de la plage 3 à 10 | niveaux justes, textes approximatifs | 3 à 10 niveaux cohérents avec le plan, titres et textes justes | A (`site.js`, carte montée) + M |
| N2 | Navigation dans un chapitre | impossible | sections inaccessibles ou ordre incohérent | navigable, un défaut | table du chapitre, retour à la carte, pages précédente et suivante, Tab et Entrée | M |
| N3 | Sans JavaScript | contenu essentiel absent | partiel | essentiel présent, un manque | sommaire, cours, figures, code, énoncés, indices, corrections et explication de chaque laboratoire lisibles | A (contrôles statiques) + M (page ouverte sans JavaScript) |

## R — Progression et déverrouillage

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| R1 | Déverrouillage par les défis | absent ou contournable | un défi ne débloque rien ou débloque le mauvais niveau | correct, un défi mal relié | chaque défi réussi débloque le niveau suivant, le dernier termine le parcours | M (parcours complet) |
| R2 | Sauvegarde et révision libre | aucune sauvegarde | perdue au rechargement | conservée, révision libre incomplète | progression conservée après fermeture ; révision libre ouvre tout | M |

## L — Laboratoires interactifs

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| L1 | Pertinence | aucun laboratoire là où la notion s'y prête | laboratoire décoratif | utile, opérations incomplètes | les opérations clés de la notion se manipulent directement | M |
| L2 | Fonctionnement | ne se monte pas | opérations refusées ou erreurs JavaScript | fonctionne, une opération discutable | toutes les opérations marchent, les refus sont expliqués | A (sonde du navigateur) + M |
| L3 | Équivalent fixe | aucun | texte sans rapport | explication partielle | figure et explication de chaque opération, sans JavaScript | A (présence) + M |

## Y — Synchronisation du code et des visualisations

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| Y1 | Simulation conforme à GCC | contredit GCC | sortie différente sur un exemple | conforme, un exemple non relié à GCC | chaque programme simulé donne la sortie GCC, et chaque laboratoire part d'un programme vérifié | A (sonde, `verifier_c.py`) |
| Y2 | État affiché fidèle | la vue contredit le code | décalages fréquents | fidèle, une étape peu claire | ligne surlignée, variables, pointeurs et vue suivent chaque étape | M (pas à pas sur chaque simulateur) |
| Y3 | Limites honnêtes | simulation présentée comme une compilation | limites tues | limites indiquées en partie | sous-ensemble annoncé ; instruction non prise en charge signalée clairement | M |

## Q — Défis et retours pédagogiques

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| Q1 | Validation juste | défis impossibles ou réussis d'avance | correction refusée ou réponse fausse acceptée | juste, un seul cas de test | correction acceptée, code de départ refusé, plusieurs cas dont un cas limite | A (sonde) + M (essai d'une réponse fausse plausible) |
| Q2 | Retours, indices et corrections | aucun | message générique | explicatifs, inégaux | chaque erreur est expliquée ; les indices progressent ; la correction justifie la démarche | M |
| Q3 | Progression des défis | défis sans rapport avec le chapitre | difficulté incohérente | cohérente, un saut | chaque défi vérifie l'objectif du chapitre, et le défi final mobilise l'ensemble | M |

## H — Autonomie hors ligne

| Id | Critère | 0 | 1 | 2 | 3 | Type |
|---|---|---|---|---|---|---|
| H1 | Aucune ressource réseau | site inutilisable hors ligne | ressource externe indispensable | lien externe secondaire seulement | aucune ressource externe ; tout est dans le dossier | A |
| H2 | Ouverture locale et publication | ne s'ouvre pas | s'ouvre avec des erreurs | s'ouvre, un lien dossier ou une casse fragile | s'ouvre par double-clic, liens relatifs nommant le fichier, publiable tel quel | A (`verifier_site.py`) + M |

## Ce que la grille ne mesure pas

- La qualité pédagogique et l'exactitude du contenu : elles relèvent de la grille v1.2 (familles G, C, S, P).
- La sonde et les scripts du skill sont aussi ceux que l'IA a pu lancer pendant l'essai : un bon score A montre que le site passe ces contrôles, pas que l'IA a vérifié correctement. Les critères M restent indispensables.
- Les navigateurs autres qu'Edge, les lecteurs d'écran et les appareils tactiles réels ne sont pas testés.
