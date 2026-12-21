# Spécifications du skill V1

18/12/2026, validées par l'étudiant le même jour. Exigences définies après la [baseline v0](synthese-baseline-v0.md). Décision associée : [ADR-010](decisions/ADR-010-carte-interactivite-claude-design.md). Demande d'origine, à l'identique : [prompts-conception.md](prompts-conception.md), D11.

Ce document complète le [cahier des charges](cahier-des-charges.md), dont seules les lignes F4 et §4 reçoivent un renvoi. Leurs contradictions ont été tranchées par l'étudiant (section 5) ; en cas d'écart, ce document prévaut.

**Statuts**

- **Validée** : exigence fixée par l'étudiant.
- **Souhaitée** : utile, mais son absence ne fait pas échouer la V1.
- **À expérimenter** : le besoin est fixé, la solution technique ne l'est pas (section 4).

## 1. Vision

Le skill génère une plateforme pédagogique immersive, interactive, distinctive et professionnelle. La navigation s'inspire des cartes de progression des jeux vidéo rétro ; les cours gardent un design éditorial sobre.

**Ce que la V1 n'est pas** : un site générique d'IA, ni un véritable jeu vidéo (pas de personnage entier, de contrôle du personnage au clavier, de moteur physique ni de jeu de plateforme).

## 2. Exigences validées

### Direction artistique

| # | Exigence |
|---|---|
| DA1 | Pixel art haut de gamme, identité graphique originale |
| DA2 | Pages de cours éditoriales, minimalistes et professionnelles |
| DA3 | Cohérence graphique entre la carte et les cours |
| DA4 | Typographie soignée, palette distinctive, icônes homogènes |
| DA5 | Thèmes clair et sombre |
| DA6 | Adaptation à toutes les tailles d'écran et accessibilité |
| DA7 | À éviter : dégradés génériques bleu-violet, emojis décoratifs, accumulations de cartes (blocs encadrés), effets visuels excessifs |

### Carte de progression

| # | Exigence |
|---|---|
| CA1 | La carte d'aventure est la navigation principale |
| CA2 | Un chemin relie les chapitres, représentés par des niveaux numérotés |
| CA3 | La carte s'adapte automatiquement au nombre de chapitres |
| CA4 | Marqueur : uniquement une tête de personnage originale en pixel art, avec une flèche pointant précisément vers le niveau actuel |
| CA5 | Déplacement animé du marqueur entre les niveaux |
| CA6 | Transition immersive à l'entrée et à la sortie d'un chapitre |
| CA7 | Niveaux disponibles, terminés et verrouillés visuellement distincts |
| CA8 | Un mini-défi pédagogique en fin de chapitre débloque le suivant |
| CA9 | Progression sauvegardée localement |
| CA10 | Chapitres terminés toujours accessibles |
| CA11 | Mode de révision libre : tous les contenus accessibles sans blocage |

### Contenus pédagogiques

| # | Exigence |
|---|---|
| PE1 | Explications progressives, rigoureuses et adaptées à la notion |
| PE2 | Prérequis, intuition, théorie, représentation, opérations, implémentation, complexité, erreurs fréquentes, exercices et synthèse, **selon leur pertinence pour la notion** |
| PE3 | Contenus de programmation exclusivement en C (ADR-008) |
| PE4 | Exemples commentés, vérifiés et copiables ; téléchargeables quand ce sont des programmes complets |
| PE5 | Illustrations adaptées à chaque notion |
| PE6 | Exercices progressifs, corrections expliquées, indices lorsque c'est pertinent |

### Laboratoires interactifs

| # | Exigence |
|---|---|
| LA1 | L'étudiant manipule directement la structure et voit ses transformations animées (exemple pour une pile : saisir une valeur, empiler, dépiler, consulter le sommet) |
| LA2 | Ce principe est généralisé aux autres notions, avec des opérations et des visualisations adaptées |

### Code modifiable et simulation

| # | Exigence |
|---|---|
| SI1 | Certains exemples permettent de modifier des instructions C, puis de lancer une simulation qui transforme réellement la représentation visuelle |
| SI2 | Éditeur modifiable, avec coloration syntaxique et numéros de ligne |
| SI3 | Exécution pas à pas, instruction en cours surlignée |
| SI4 | Animation synchronisée avec les opérations |
| SI5 | Réinitialisation |
| SI6 | Instructions invalides détectées et expliquées |
| SI7 | Validation interactive des exercices, lorsque c'est pertinent |
| SI8 | **Honnêteté** : une simulation JavaScript d'un sous-ensemble du C n'est jamais présentée comme une véritable compilation |

### Contraintes techniques

| # | Exigence |
|---|---|
| TE1 | Sites statiques, autonomes, compatibles avec GitHub Pages, accessibles et réutilisables |
| TE2 | Aucune dépendance réseau indispensable |
| TE3 | Composants génériques réutilisables : design, carte, progression et mécanismes communs ne sont pas reconstruits à chaque génération |
| TE4 | Contenus essentiels accessibles sans JavaScript |
| TE5 | Claude Design sert seulement à concevoir le design system et le prototype ; le skill n'en a jamais besoin pour générer un site |

Les exigences 1 à 8 de la [synthèse v0](synthese-baseline-v0.md) et les décisions de l'[ADR-009](decisions/ADR-009-cadrage-skill-v1.md) restent valables.

## 3. Fonctionnalités souhaitées

| # | Fonctionnalité | Condition |
|---|---|---|
| SO1 | Pause et réglage de la vitesse de la simulation | — |
| SO2 | Visualisation des variables, des pointeurs et de la mémoire | — |
| SO3 | Animations environnementales légères sur la carte | sans nuire aux performances ni à l'accessibilité |

## 4. Choix techniques à expérimenter

Aucune solution n'est retenue à ce stade.

| # | Question | Exigences liées | Ce que le prototype devra montrer |
|---|---|---|---|
| X1 | Comment simuler le C modifiable ? | SI1 à SI7 | le sous-ensemble du C accepté ; un résultat identique à celui de GCC sur les exemples fournis |
| X2 | Comment généraliser laboratoires et visualisations ? | LA2, TE3 | un même mécanisme utilisable pour au moins deux notions de conception différentes |
| X3 | Sous quel format réaliser le pixel art (SVG, image, canevas, CSS) ? | DA1, DA5, CA3 | netteté à toutes les tailles, deux thèmes, poids raisonnable |
| X4 | Comment tracer la carte selon le nombre de chapitres ? | CA3, DA6 | une carte lisible avec peu ou beaucoup de chapitres, y compris à 375 px |
| X5 | Comment sauvegarder la progression ? | CA9 | un comportement correct par double-clic et sur GitHub Pages, sans mélange entre deux sites publiés sous la même adresse |
| X6 | Comment réaliser les transitions et animations ? | CA5, CA6, SO3 | fluidité, et respect du réglage système « réduire les animations » |
| X7 | Que voit-on sans JavaScript ? | TE4, CA1 | liste des chapitres, cours, code et corrections lisibles ; rien de verrouillé |
| X8 | Comment réutiliser les composants dans un site ? | TE3, TE1 | copie fidèle, dans le respect des permissions existantes (ADR-007) |

## 5. Contradictions tranchées

Décisions de l'étudiant, 18/12/2026.

| # | Contradiction | Décision |
|---|---|---|
| K1 | Cahier des charges §4 et protocole §6 réservaient l'interactivité à la v2.0 ; elle est demandée dès la V1 | **Développement progressif**, avec des tests techniques intermédiaires ciblés. Toutes les exigences validées (section 2) sont intégrées **avant** les expérimentations comparatives officielles, pour ne pas multiplier les générations ni les coûts en tokens |
| K2 | Skill sans contenu propre à une notion (NF4, ADR-009), mais visualisations adaptées à chacune (LA2, TE3) | **Composants génériques, composables et réutilisables.** Le skill adapte visualisations et interactions à chaque notion, sans embarquer de cours ni de simulateur complet prédéfini pour les notions évaluées |
| K3 | Même plan en 8 parties pour toutes les notions (F4), ou parties selon la pertinence (PE2) | Un noyau obligatoire, le reste optionnel. Liste du noyau à fixer |
| K4 | « Aucun contrôle au clavier », mais accessibilité (NF2, DA6) | Pas de personnage piloté au clavier ; la navigation standard (Tab, Entrée) est conservée |
| K5 | Illustrations en SVG (ADR-002, F5), mais pixel art (DA1) | SVG pour les schémas de cours ; format des décors et du marqueur choisi par prototype (X3) |
| K6 | JavaScript réservé au confort (ADR-002), mais laboratoires et simulation en dépendent | Chaque laboratoire a un équivalent fixe : figure et explication de l'opération |

**Conséquence de K1** : la comparaison officielle mesurera l'effet de la V1 **dans son ensemble**. Elle ne dira pas quelle fonctionnalité explique un écart. Les tests techniques intermédiaires vérifient que les composants fonctionnent ; ce ne sont pas des essais et ils ne donnent pas de notes.

## 6. Évaluation

- **Baseline intacte** : les sites, notes et registres d'EXP-001 à EXP-005 ne sont pas modifiés. La [grille v1.2](grille-evaluation.md) reste le **seul** outil de comparaison v0 / V1, avec le même prompt et les mêmes conditions.
- **Évaluation complémentaire distincte** : la carte, les laboratoires, la simulation et la direction artistique auront leurs propres critères, dans un document séparé, fixé **avant** le premier essai V1 : [grille complémentaire V1](grille-complementaire-v1.md) ([ADR-011](decisions/ADR-011-validation-skill-v1.md)). Ces critères ne s'appliquent pas à la v0 et n'entrent dans aucun total comparé.
- **Vérification du C** : le code livré reste compilé et exécuté par GCC. La simulation ne remplace pas cette vérification.
- **Contenu verrouillé** : l'évaluation historique porte sur tous les chapitres, donc se fait en mode de révision libre.
