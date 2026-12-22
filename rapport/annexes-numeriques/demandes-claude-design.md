# Demandes adressées à Claude Design

Trois demandes, faites hors de Claude Code pendant la conception du design system (18/12/2026). Le journal ci-dessous a été récupéré auprès de Claude Design et fourni par l'étudiant le 22/12/2026. Il est recopié **intégralement et sans modification** après la section suivante.

- Les demandes y sont reproduites mot pour mot, selon le journal. La conversation d'origine n'a pas été consultée pour le vérifier.
- Les réalisations et les contrôles qualité sont décrits par Claude Design. Ils portent sur le **prototype**, pas sur le skill.
- Traces du prototype : [README](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/README.md), captures, PDF et [export original](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/export-original/design-system-archipel.zip).

## Prototype et version livrée

Le prototype fixe l'apparence et l'ergonomie. Les fonctions du skill ont été réalisées ensuite avec Claude Code, étape par étape ([D13 à D23](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/prompts-conception.md)), puis corrigées dans les versions V1.1 à V2.1. Version livrée : skill V2.1, [socle](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/.claude/skills/generating-pedagogical-sites/assets/socle/README.md).

| Sujet | Prototype Claude Design | Version livrée dans le skill |
|---|---|---|
| Contenu | Un seul exemple, « Les piles en C » ; pages du niveau 04 seulement | Socle sans contenu de cours ; le skill écrit le site selon la notion |
| Directions A et B | Conservées en archives dans l'export | Absentes du socle |
| Nombre de niveaux | Annoncé variable, montré avec 8 niveaux | De 3 à 10, une mise en page testée pour chaque nombre |
| Affichage de la carte | 1440 × 810 et version mobile | Adapté à la fenêtre, sans bandes vides, défilement si besoin |
| Panneau d'aperçu | Change de côté s'il couvre un niveau | Ne change plus de côté : les mises en page lui gardent un coin libre |
| Déverrouillage | Le niveau suivant est disponible d'avance | Réussir le défi d'un niveau ouvre le suivant ; révision libre en plus |
| Navigation et progression | Liens simulés, rien n'est enregistré | Vraies pages reliées, progression enregistrée dans le navigateur |
| Polices et images | Polices chargées depuis Google Fonts, images PNG séparées | Tout est local et fonctionne hors ligne par double-clic |
| Laboratoire | Pile uniquement | Opérations définies par le skill ; vues pour les piles, les objets reliés, les appels et les variables |
| Éditeur C | Corps de `main`, fonctions de `pile.h`, variables `int`, calculs, `printf` avec `%d` | Moteur générique : aussi conditions, boucles, fonctions, pointeurs et mémoire, selon la notion. Toujours une simulation, jamais une compilation |
| Défi | Un exemple : trois éléments, 50 au sommet, 4 appels au plus | Question, suite d'appels ou code à écrire ; indices, correction et exigences de méthode |
| Score | Valeur fixe | Calculé selon les indices et la consultation de la correction |
| Sans JavaScript | Non traité dans le journal | Cours, exercices et corrections lisibles |

Repris avec peu de changements : l'univers et ses ressources, le marqueur, les animations de la carte, les typographies, les deux thèmes et le style des pages. Les limites de la version livrée sont dans la [synthèse finale](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/synthese-finale.md).

Une précision sur le journal : son tableau de l'étape 2 place l'ancien aperçu « en haut à droite ». Sur la [capture](https://github.com/yaniswdy/pedagogical-site-generator/blob/main/documentation/conception-artistique/captures/1-direction-C_archipel-des-piliers.png), il est à droite, à mi-hauteur, sous le niveau 08.

---

<!-- Début du journal d'origine, non modifié -->

# Journal de conception artistique : Pedagogical Site Generator

Ce document retrace la conception de l'identité visuelle du skill de génération de sites pédagogiques, depuis l'exploration de trois directions artistiques jusqu'à la version actuelle du Design System **« Pedagogical Site Generator — Design System »**. L'exemple utilisé tout au long du travail est le cours « Les piles en C », en huit niveaux.

Le travail s'est fait en trois demandes successives, présentées ici dans l'ordre chronologique. Chaque demande est reproduite **mot pour mot**, telle qu'elle a été reçue, dans un bloc de texte brut. Les deux premières ont été saisies dans la conversation. La troisième a été transmise sous forme de fichier texte joint, dont le contenu est recopié tel quel.

## Vue d'ensemble

| Étape | Demande | Résultat principal |
| --- | --- | --- |
| 1 | Exploration de trois directions artistiques pour la page d'accueil-carte | Trois concepts complets et interactifs (A forêt, B technologique, C archipel) partageant la même organisation |
| 2 | Choix de la direction C et perfectionnement de la carte | Carte de l'Archipel modulaire, animée, adaptée au mobile, avec un défi final distinct ; A et B archivés |
| 3 | Conception des interfaces pédagogiques | Page de cours, laboratoire, éditeur C simulé, mini-défi et écran de réussite, en thème clair et sombre |

---

## Étape 1 : trois directions artistiques pour la carte

### Demande originale

~~~~text
Tu interviens en tant que directeur artistique senior, product designer et spécialiste des interfaces de jeux vidéo indépendants haut de gamme.
Je travaille sur un projet universitaire consistant à concevoir un skill d'intelligence artificielle capable de générer automatiquement des sites pédagogiques interactifs sur différentes notions informatiques.
Je souhaite créer une identité visuelle exceptionnelle, originale et immédiatement reconnaissable, très éloignée des interfaces génériques habituellement générées par intelligence artificielle.
Concept
La plateforme n'est pas un jeu vidéo, mais une plateforme pédagogique dont la navigation principale prend la forme d'une carte d'aventure en pixel art.
Chaque chapitre du cours correspond à un niveau numéroté placé sur un chemin traversant la carte.
Écran à concevoir
Pour cette première étape, concentre-toi exclusivement sur la page d'accueil et sa carte de progression.
Utilise comme exemple un cours intitulé « Les piles en C », avec huit niveaux :
01 — Introduction
02 — Principe LIFO
03 — Représentation en mémoire
04 — Empiler et dépiler
05 — Implémentation en C
06 — Laboratoire interactif
07 — Complexité et erreurs fréquentes
08 — Défi final
Éléments indispensables

* Une véritable carte d'aventure illustrée en pixel art de haute qualité.
* Un chemin reliant naturellement les huit niveaux.
* Des points de niveau numérotés intégrés harmonieusement au décor.
* Un marqueur de progression constitué uniquement d'une tête de personnage originale en pixel art, accompagnée d'une petite flèche pointant précisément vers le niveau actuel.
* Aucun personnage entier et aucune mécanique de jeu de plateforme.
* Une distinction visuelle élégante entre les niveaux terminés, disponibles et verrouillés.
* Une indication discrète de la progression globale.
* Un aperçu du chapitre sélectionné.
* Une interface permettant d'entrer dans le chapitre.
* Une composition immersive dans laquelle la carte occupe la majeure partie de l'écran.

Qualité artistique attendue
Je veux un résultat digne d'un jeu vidéo indépendant bénéficiant d'une excellente direction artistique.
Le pixel art doit être détaillé, cohérent, maîtrisé et original. Les décors doivent raconter une histoire visuelle, avec une véritable attention portée à la composition, aux couleurs, aux textures, à la profondeur et à l'éclairage.
L'interface doit rester mature et professionnelle, adaptée à des étudiants universitaires.
Évite absolument :

* Les interfaces génériques de type dashboard SaaS.
* Les dégradés bleu-violet habituels des sites générés par IA.
* Les emojis décoratifs.
* Les accumulations de cartes et de boutons arrondis.
* Le pixel art simpliste ou enfantin.
* Les décors constitués uniquement de formes géométriques approximatives.
* Les copies directes de personnages ou de cartes issus de jeux vidéo existants.
* Les éléments décoratifs qui nuisent à la lisibilité.

Exploration artistique
Propose trois concepts visuels distincts :
A — Un univers naturel et immersif, avec forêts, montagnes, rivières et villages.
B — Un univers d'exploration technologique, avec laboratoires, infrastructures futuristes et éléments informatiques intégrés au paysage.
C — Un univers fantastique, avec îles, ruines anciennes, temples et paysages mystérieux.
Les trois concepts doivent conserver la même organisation fonctionnelle afin que je puisse comparer leur direction artistique.
Je veux voir de véritables propositions visuelles, pas uniquement des descriptions textuelles ou des wireframes.
Ne développe pas encore les pages de cours, les laboratoires interactifs ou les exercices. Nous les concevrons après avoir sélectionné l'identité visuelle principale.
Privilégie la qualité artistique et la cohérence de chaque proposition plutôt que la quantité de fonctionnalités.
~~~~

### Réalisation

Le Design System, créé vide au départ, a été rempli avec trois propositions complètes de la page d'accueil, chacune visible en version interactive (1440 × 810 pixels) :

- **A · Le Val des Cairns** (univers naturel) : une vallée en fin d'après-midi. On y trouve un village au départ, des forêts de conifères, une rivière née d'une cascade et des montagnes enneigées. Des cairns (piles de pierres) jalonnent le chemin.
- **B · Plateau Kernel** (exploration technologique) : un avant-poste de recherche au crépuscule, au pied de mesas striées. Un canal de refroidissement lumineux remplace la rivière, une voie maglev balisée d'ambre remplace le chemin, et des tranchées de câbles à angle droit dessinent un circuit imprimé dans le sol.
- **C · L'Archipel des Piliers** (univers fantastique) : des îles à l'aube, reliées par des ponts de cordes. Le décor mêle ruines, colonnes, piliers de blocs empilés, un temple à degrés et une île haute pour le défi final.

S'y ajoutent deux composants transversaux : **MarqueurTete**, la tête-marqueur dans les trois univers, et **PointNiveau**, les quatre états d'un niveau. Le Design System contient aussi les couleurs (un thème par concept), la typographie, une couverture et un guide rédigé.

### Choix artistiques et techniques

**Organisation commune aux trois concepts.** Pour que la comparaison porte uniquement sur la direction artistique, les trois cartes partagent la même structure :
- les mêmes coordonnées pour les huit niveaux et le même tracé de chemin (une courbe passant par tous les niveaux), qui part du bas à gauche et finit en hauteur, en haut à droite, sur le défi final ;
- la même disposition de l'interface : cartouche en haut à gauche (titre, progression en 8 segments), aperçu du chapitre à droite, légende en bas à gauche ;
- une zone à droite laissée libre pour le panneau d'aperçu.

**Pixel art.**
- Les cartes sont peintes à la résolution native de 480 × 270 pixels, puis agrandies exactement ×3 sans lissage.
- Elles sont générées par programme (Python, NumPy, Pillow) : relief par bruit fractal, tramage ordonné (Bayer 4 × 4), palettes limitées en rampes de couleurs, lumière venant du haut à gauche et ombres portées vers le bas à droite.
- Les éléments du décor (arbres, maisons, cairns, containers, colonnes…) sont des sprites dessinés par code.

**Narration visuelle.** Chaque univers illustre l'idée de pile dans son décor :

| Univers | Évocation de la pile | Niveau 04 « Empiler et dépiler » | Défi final |
| --- | --- | --- | --- |
| A | Cairns | Chantier de rondins empilés | Cairn-balise allumé |
| B | Containers empilés | Grue qui empile | Radiotélescope |
| C | Piliers de blocs | Temple à degrés | Île haute |

**Interface.**

| Univers | Panneaux | Titres | Texte | Couleurs |
| --- | --- | --- | --- | --- |
| A | Parchemin, bord crénelé | Pixelify Sans | Literata | Rouille, vert mousse, or |
| B | Console graphite, équerres ambre | Silkscreen | IBM Plex Mono | Palette volontairement sans bleu-violet |
| C | Pierre sombre, double filet d'or | Jacquard 24 | EB Garamond | Bleu nuit, jade, or |

**Marqueur de progression.**
- Une tête d'exploratrice originale de 16 × 16 pixels, avec une flèche de 7 pixels pointée sur le badge du niveau en cours.
- Le visage est commun aux trois univers ; seule la coiffe change : bonnet tricoté (A), casque audio (B), capuche (C).
- La tête flotte de ±1 pixel.

**États des niveaux.**
- Terminé : badge et fanion.
- En cours : anneau qui pulse.
- Disponible : anneau pointillé.
- Verrouillé : cadenas et socle assombri.

La couleur n'est jamais le seul indice : chaque état a aussi sa forme.

**Dynamique.**
- Les éléments variables (badges, numéros, états, sélection, marqueur) sont dessinés en JavaScript sur un canvas par-dessus l'image de fond.
- L'aperçu se met à jour au clic ou avec les flèches du clavier.
- L'option « réduire les animations » est respectée.

**Contrôles qualité.**
- Captures automatisées et ajustements successifs : crêtes et strates des montagnes de A, sol, dalles et canalisations de B, correction d'un défaut de masque des îles de C.
- Vérification des contrastes et contrôle dans la visionneuse réelle.

### Améliorations par rapport à la version précédente

Première version : le Design System était vide.

---

## Étape 2 : choix de la direction C et perfectionnement de la carte

### Demande originale

~~~~text
Je retiens officiellement la direction C — L'Archipel des Piliers. Le résultat correspond très bien à ma vision artistique.
Conserve les concepts A et B comme archives de conception, mais concentre désormais tout le travail sur la direction C.
Je souhaite perfectionner la carte actuelle sans dénaturer son identité visuelle.
Éléments à préserver

* L'univers des îles reliées par des ponts.
* La qualité et la richesse du pixel art.
* La palette bleu profond, turquoise, vert naturel et doré.
* L'élégance des panneaux sombres.
* L'ambiance immersive et mature.
* Le marqueur constitué uniquement d'une tête de personnage avec une flèche.
* La disposition générale de l'interface.

Améliorations demandées

1. Perfectionner les détails graphiques du marqueur de progression tout en conservant son format compact.
2. Ajouter des animations environnementales subtiles et cohérentes : reflets sur l'eau, cascades, végétation et lumières.
3. Concevoir une animation fluide du déplacement du marqueur entre deux niveaux, en suivant le chemin.
4. Proposer une transition immersive lors de l'entrée dans un chapitre, par exemple un zoom accompagné d'un fondu.
5. Concevoir une animation de déverrouillage d'un nouveau niveau.
6. Améliorer si nécessaire la disposition du panneau d'aperçu afin qu'il ne masque aucun point de navigation important.
7. Donner au dernier niveau une identité visuelle particulière, digne d'un défi final.
8. Perfectionner la lisibilité et la hiérarchie typographique sans perdre l'élégance actuelle.
9. Prévoir une adaptation de l'interface aux écrans mobiles.
10. Conserver la navigation accessible au clavier et la prise en charge de la réduction des animations.

Réutilisabilité
Cette carte sera utilisée par un skill générant automatiquement des sites pédagogiques sur différentes notions informatiques.
Elle devra donc pouvoir accueillir un nombre variable de niveaux.
Réfléchis à une conception modulaire dans laquelle les îles, les ponts, les marqueurs et les décors peuvent être réutilisés et repositionnés.
Évite d'intégrer définitivement les numéros, les titres et les éléments de progression dans les images de fond.
Distingue les ressources graphiques réutilisables des éléments dynamiques de navigation.
Ne génère pas plusieurs cartes complètes supplémentaires pour le moment. Explique brièvement comment cette modularité pourrait être obtenue et signale les éventuelles limites techniques.
Périmètre
Travaille uniquement sur le perfectionnement de la carte et de ses interactions.
Ne commence pas encore la conception des pages pédagogiques, des laboratoires ou de l'éditeur de code.
Privilégie la qualité des finitions plutôt que l'ajout de fonctionnalités superflues.
Corrige également le nom du Design System : Pedagogical Site Generator — Design System.
~~~~

### Réalisation

- **Direction retenue.** C devient la direction officielle ; A et B passent dans un groupe « Archives » et leurs thèmes sont marqués « archive ».
- **Nouveau nom.** Le Design System s'appelle désormais « Pedagogical Site Generator — Design System ».
- **Nouveaux composants :**
  - **AccueilArchipel** : l'accueil sur ordinateur, avec un bandeau de démonstration des animations ;
  - **AccueilArchipelMobile** : l'accueil sur mobile ;
  - **AtlasArchipel** : le catalogue des ressources réutilisables.
- **Composants mis à jour :** MarqueurTete, PointNiveau et la couverture.

### Choix artistiques et techniques

**Modularité.** La carte, auparavant peinte d'un seul bloc, est décomposée en ressources sans aucun texte, chiffre ni chemin :

| Ressource | Contenu |
| --- | --- |
| `archipel-fond.png` | Mer, ciel, soleil, arche et aiguilles à l'horizon |
| `archipel-atlas.png` | 7 îles, chacune en trois calques (hauts-fonds, corps avec falaise, masque du plateau) ; 6 arbres ; 12 monuments (colonnes, piliers empilés, ruines, temple, observatoire, porte, barque, sanctuaire final) |
| Métadonnées de l'atlas | Emplacements, points d'ancrage, emplacements d'arbres, cascades |

Tout ce qui dépend du cours est **dessiné à l'exécution** à partir des données (`PileMap.Archipel.mount(el, { fond, atlas, course, levels, layout })`) :
- le chemin : pavé sur les plateaux, en marches sur les falaises, en pont de planches avec cordes, poteaux et ombre au-dessus de l'eau ;
- les sceaux, les badges et les numéros ;
- les arbres, placés en évitant le chemin, les niveaux et les monuments ;
- les lanternes, la progression et toutes les animations.

Le dernier niveau reçoit automatiquement l'identité du défi final.

**Marqueur perfectionné, toujours en 16 × 16 pixels.**
- Capuche de lin à pli clair, ombre intérieure qui détache le visage, frange en mèches, reflet dans les yeux, joues rosées, fermoir d'or au col.
- Contour prune plutôt que noir pur, flèche dorée à reflet.
- En déplacement, la tête sautille, se retourne dans le sens de la marche et projette une petite ombre.

**Animations du décor :**
- environ 170 reflets qui dérivent sur la mer, dorés dans le sillage du soleil ;
- écume qui respire au bord des hauts-fonds ;
- cascades et embruns ;
- une rafale de vent qui traverse la carte et allume la cime des arbres ;
- lanternes vacillantes, goélands, faisceau du sanctuaire final.

**Progression :**
1. un fanion se plante sur le niveau terminé ;
2. les lanternes du pont suivant s'allument une à une ;
3. la tête suit le chemin jusqu'au niveau suivant, avec un mouvement en douceur et une durée proportionnelle à la distance (1,1 à 2,6 s).

**Déverrouillage (1,3 s).** Le cadenas tremble puis se brise en éclats. Un cercle de runes dorées s'élargit, une colonne de lumière monte, et le badge pivote de « verrouillé » à « disponible ».

**Entrée dans un chapitre :**
- les panneaux s'effacent ;
- la carte zoome ×2,6 sur le niveau en restant nette au pixel ;
- un fondu mène à une carte de titre du chapitre, avec un chargeur en 8 cases ;
- Échap ou « Retour à la carte » inverse la transition.

**Panneau d'aperçu.** Il est ancré en bas à droite pour libérer le coin supérieur droit, où se trouve le défi final. S'il devait couvrir un niveau, il passe automatiquement à gauche.

**Défi final :**
- sur la carte : île haute avec deux cascades, sanctuaire à toit d'or, sceau plus grand cerclé d'or, badge agrandi avec cadre, ailes et cimier d'or, et un faisceau de lumière, faible tant que le niveau est verrouillé ;
- dans l'interface : double cadre d'or, bandeau « Épreuve finale » et bouton « Relever le défi ».

**Typographie.**

| Police | Rôle |
| --- | --- |
| Jacquard 24 | Les noms : cours, niveau, écran de transition |
| Pixelify Sans | Les informations courtes : sur-titres, statut, progression, bouton |
| EB Garamond (18 px) | Le texte de lecture |

**Mobile (moins de 760 px).**
- La cartouche devient un bandeau en haut.
- La carte passe à ×2 dans une bande panoramique qui défile et se recentre sur le niveau choisi.
- L'aperçu devient une feuille en bas, dépliable avec « Détails ».

**Accessibilité.**
- Clavier : flèches, Début, Fin, Entrée et Échap.
- Une liste de boutons invisible, un par niveau, rend la carte lisible par un lecteur d'écran.
- Le réglage « réduire les animations » est suivi en direct : la progression s'applique sans trajet et l'entrée devient un simple fondu.

**Limites techniques identifiées :**
- les formes des îles sont fixes ;
- les mises en page reposent sur des gabarits à vérifier une fois (environ 50 pixels d'art entre deux niveaux, ponts sans croisement) ;
- au-delà de 10 à 12 niveaux, il faudra une carte en plusieurs régions ;
- le chemin calculé peut frôler un relief ;
- la densité des arbres dépend des emplacements prévus.

**Contrôles qualité.** Captures des séquences animées, de la version mobile et du mode sans animation. Trois corrections en ont découlé :
- l'écran de transition restait visible avant l'entrée ;
- l'écume était trop marquée ;
- le texte de progression était mal formulé.

### Améliorations par rapport à la version précédente

| Avant (étape 1) | Après (étape 2) |
| --- | --- |
| Carte C peinte d'un seul bloc, avec chemin et socles intégrés à l'image | Ressources réutilisables et repositionnables ; chemin, numéros et progression générés à partir des données ; nombre de niveaux variable |
| Décor statique | Mer, écume, cascades, végétation, lanternes, goélands et faisceau animés |
| Marqueur fixe au-dessus du niveau | Marqueur détaillé qui se déplace le long du chemin |
| Aucune transition | Animations de progression, de déverrouillage et d'entrée dans un chapitre |
| Panneau d'aperçu placé en haut à droite | Panneau ancré en bas, qui change de côté si nécessaire |
| Défi final traité comme les autres niveaux | Identité propre sur la carte et dans l'interface |
| Ordinateur uniquement | Version mobile dédiée |
| Hiérarchie typographique de départ | Rôle de chaque police clarifié, texte de lecture agrandi |

---

## Étape 3 : interfaces pédagogiques d'un niveau

### Demande originale

~~~~text
Je valide la direction artistique et le design actuel de la carte de l'Archipel des Piliers.

Ne modifie plus la carte ni ses ressources graphiques pour cette étape.

Nous allons maintenant concevoir les interfaces pédagogiques accessibles lorsqu'un étudiant entre dans un niveau.

## Direction artistique

Conserve l'identité visuelle de l'Archipel :

- Bleu profond, turquoise et doré.
- Élégance des bordures et des ornements.
- Cohérence des icônes et des composants.
- Références discrètes à l'univers pixel art.
- Atmosphère immersive, mature et professionnelle.

Cependant, les pages pédagogiques doivent être plus sobres que la carte. Elles doivent offrir un excellent confort de lecture pendant des sessions d'apprentissage prolongées.

Réserve Jacquard 24 aux titres d'ambiance et aux éléments décoratifs courts. Utilise une typographie particulièrement lisible pour les explications, les titres techniques et les exercices, ainsi qu'une police monospace adaptée au code C.

Évite les interfaces génériques, les accumulations de cartes, les décorations excessives et les éléments qui détournent l'attention du contenu.

## Écran 1 — Page de cours

Utilise le niveau 04, « Empiler et dépiler », comme exemple.

Conçois une page pédagogique représentative comprenant :

- Un en-tête indiquant le niveau, le chapitre et la progression.
- Un bouton de retour vers la carte.
- Une navigation entre les sections du chapitre.
- Des explications pédagogiques structurées.
- Des schémas illustrant les opérations sur une pile.
- Des exemples de code C commentés.
- Des encadrés pour les points importants et les erreurs fréquentes.
- Une navigation vers la section suivante.
- Une transition naturelle vers le laboratoire interactif.

La carte reste la navigation principale entre les chapitres. Ne recrée pas un menu latéral permanent contenant tous les niveaux.

## Écran 2 — Laboratoire interactif

Conçois une interface permettant de manipuler directement une pile.

L'étudiant doit pouvoir :

- Saisir une valeur.
- Empiler un élément.
- Dépiler un élément.
- Consulter le sommet.
- Réinitialiser la structure.
- Observer les transformations en animation.

Prévois une visualisation claire de la pile, du sommet, de sa taille et de son état.

Les opérations doivent produire un retour pédagogique explicite, notamment lorsque la pile est vide ou pleine.

Le laboratoire doit être visuellement remarquable, tout en restant scientifiquement rigoureux et intuitif.

## Écran 3 — Éditeur de code C et visualisation synchronisée

Conçois un espace de travail dans lequel l'étudiant peut modifier des instructions C et observer leurs effets sur une structure de données.

Prévois :

- Un éditeur de code modifiable.
- La coloration syntaxique du C.
- Les numéros de ligne.
- Le surlignage de l'instruction en cours.
- Les commandes Exécuter, Pas à pas, Pause et Réinitialiser.
- Un réglage de la vitesse.
- Une représentation animée de la pile.
- Une zone affichant les variables et l'état de la structure.
- Une console de résultats et d'erreurs.
- Une explication de l'opération en cours.

L'interface doit clairement distinguer une simulation pédagogique d'une véritable compilation du langage C.

Ne prétends pas disposer d'un compilateur C fonctionnel si ce n'est pas le cas. Pour cette étape de conception, une démonstration interactive limitée est suffisante.

## Écran 4 — Mini-défi et réussite du chapitre

Conçois une expérience de validation pédagogique permettant de débloquer le niveau suivant.

Utilise comme exemple un défi dans lequel l'étudiant doit obtenir une pile contenant exactement trois éléments, avec la valeur 50 au sommet.

Prévois :

- Un objectif clairement formulé.
- Une interface de résolution interactive.
- Un bouton de validation.
- Un système d'indices.
- Un retour explicatif en cas d'erreur.
- Une animation de réussite élégante.
- Un récapitulatif des connaissances acquises.
- Un bouton permettant de retourner sur la carte et de débloquer le niveau suivant.

Évite les récompenses enfantines et les effets visuels excessifs.

## Exigences communes

- Cohérence avec le design system existant.
- Composants génériques et réutilisables pour différentes notions informatiques.
- Responsive design.
- Thèmes clair et sombre.
- Navigation accessible au clavier.
- Contrastes suffisants.
- Prise en compte de la réduction des animations.
- Contenus pédagogiques exclusivement en C.

## Livrables

Ajoute ces quatre interfaces représentatives au Design System existant.

Complète les couleurs, la typographie, les composants et les règles graphiques uniquement lorsque cela est nécessaire.

Ne génère pas un cours complet. Ne développe pas l'intégralité du moteur pédagogique ni du skill.

Nous sommes encore dans la phase de conception visuelle et de prototypage.

Privilégie une qualité artistique et ergonomique exceptionnelle, la cohérence des interfaces et la réutilisabilité des composants.
~~~~

### Réalisation

La carte et ses ressources n'ont pas été modifiées. Sept composants ont été ajoutés dans un groupe « Pages pédagogiques », tous sur l'exemple du niveau 04 « Empiler et dépiler » :

| Composant | Contenu |
| --- | --- |
| **PageCours** | Page de cours sur ordinateur, thème clair |
| **PageCoursMobile** | La même page sur mobile, thème sombre |
| **Laboratoire** | Manipulation directe d'une pile |
| **EditeurC** | Éditeur de code C et visualisation synchronisée |
| **DefiChapitre** | Mini-défi : résolution, validation, indices |
| **DefiReussite** | Écran de réussite, avec un défi résolu automatiquement pour la démonstration |
| **KitPedagogique** | Icônes, boutons, états et encadrés communs aux quatre écrans |

### Choix artistiques et techniques

**Sobriété.** Les pages sont plus sobres que la carte. L'Archipel ne subsiste que dans quatre éléments :
- l'en-tête, toujours bleu nuit avec un filet d'or (bouton « Carte », badge du niveau, nom du chapitre, étapes Cours / Laboratoire / Code / Défi, progression, choix du thème) ;
- le badge du niveau ;
- les sur-titres en Pixelify Sans ;
- les icônes pixel.

Aucun menu latéral ne liste les niveaux : la carte reste la seule navigation entre chapitres.

**Typographie de lecture.**

| Police | Rôle | Détails |
| --- | --- | --- |
| Jacquard 24 | Titres d'ambiance | Nom du chapitre, titre de réussite ; jamais plus de 5 mots |
| IBM Plex Sans | Titres techniques, consignes, exercices | |
| Source Serif 4 | Explications | 18 px, interligne 1,65, au plus 68 caractères par ligne |
| JetBrains Mono | Code C | 14 px sur 22 px de hauteur de ligne, ligatures désactivées pour que `->` et `==` restent lisibles tels qu'on les tape |

**Thèmes clair et sombre.**
- Ajout du thème `archipel-clair`, sur papier chaud, et de 31 nouvelles couleurs : fond de page, textes, coloration syntaxique du C, encadrés, succès et erreurs, blocs de pile.
- Le clair est le thème de lecture par défaut ; le sombre sert au laboratoire, à l'éditeur et à l'écran de réussite. Un bouton bascule chaque écran.
- Tous les textes atteignent un contraste d'au moins 4,5:1, et les couleurs du code au moins 4,6:1 sur leur fond.

**Composants réutilisables** (`PileMap.Lesson`) :
- en-tête de chapitre ;
- bloc de code C : coloration, numéros de ligne, bouton Copier, variantes « à éviter » et « correct », repères numérotés reliés à des notes ;
- encadrés « À retenir », « Erreur fréquente » et « Bon à savoir », chacun avec sa couleur et son icône ;
- 25 icônes pixel dessinées sur une même grille ;
- éditeur et simulateur.

**La pile animée (`StackView`).** C'est le cœur visuel commun aux quatre écrans.
- La pile prend la forme d'un pilier de blocs posé sur un socle d'île, avec les indices de case.
- Un pointeur doré `sommet = n` désigne la prochaine case libre.
- Une bande « Mémoire » montre le tableau entier : les valeurs dépilées y restent visibles mais barrées, puisqu'elles sont toujours en mémoire sans faire partie de la pile.
- Chaque opération a son animation : le bloc descend à l'empilement et s'envole au dépilement, la consultation fait apparaître un halo, le socle tremble sur une pile vide et un bloc refusé rebondit sur une pile pleine.
- Une seule convention partout : `sommet` est le nombre d'éléments, et l'élément au sommet est `donnees[sommet - 1]`.

**Écran 1, page de cours.**
- Section « Empiler un élément » : accroche, structure `Pile`, schéma en quatre temps (avant, vérifier, écrire, avancer).
- Fonction `empiler` commentée, avec trois encadrés.
- Question d'auto-vérification, navigation vers la section suivante et passage vers le laboratoire.

**Écran 2, laboratoire.**
- Commandes : saisie d'une valeur, Empiler (aussi avec la touche Entrée), Dépiler, Consulter le sommet, Réinitialiser.
- Tableau d'état (taille, sommet, état) et journal des appels C.
- Chaque opération est expliquée en termes de C (case écrite, nouvelle valeur de `sommet`, valeur renvoyée). Pour une pile vide ou pleine, l'écran indique la cause, la conséquence en vrai C (comportement indéfini) et la correction.

**Écran 3, éditeur C.**
- Éditeur modifiable avec coloration, numéros de ligne et surlignage de l'instruction en cours.
- Commandes Exécuter, Pas à pas, Pause, Réinitialiser, et réglage de la vitesse.
- Pile animée, variables, console et explication de l'opération en cours, synchronisées avec le code.
- Un bandeau permanent indique qu'il s'agit d'une **simulation pédagogique et non d'une compilation**. L'interprète ne couvre que les fonctions de `pile.h`, les variables `int`, les opérateurs arithmétiques, `printf` avec `%d` et `return 0`.
- Toute autre instruction est signalée comme « non prise en charge par la simulation », et les fautes de pile comme des erreurs d'exécution simulées.

**Écran 4, défi et réussite.**
- Objectif : obtenir trois éléments avec 50 au sommet, en partant de `[10, 20, 30, 40]` et en au plus 4 appels.
- L'étudiant compose son programme, peut demander trois indices progressifs, puis valide. Le programme est alors rejoué sur la pile, et un échec est expliqué précisément (« 4 éléments au lieu de 3 », « le sommet vaut 40, pas 50 »).
- La réussite est sobre :
  - le bloc du sommet se cercle d'or et un anneau doré s'élargit ;
  - le badge 04 passe à l'état terminé et le 05 s'ouvre ;
  - un récapitulatif des compétences acquises précède le bouton « Retour à la carte », qui déclenche la séquence de déverrouillage sur l'archipel.

**Adaptation et accessibilité.**
- Mise en page adaptée sous 1180 px, puis en une seule colonne sous 860 px.
- Tout se fait au clavier : dans l'éditeur, Échap puis Tab permet de sortir.
- Les résultats sont annoncés aux lecteurs d'écran, et la pile a une description textuelle.
- Le réglage « réduire les animations » est respecté.

**Contrôles qualité.** Tests automatisés des cas limites : pile pleine, pile vide, dépilement fautif dans l'éditeur, défi réussi et défi raté. Plusieurs corrections en ont découlé :
- désactivation des ligatures du code (`->` et `==` s'affichaient comme des flèches et des symboles) ;
- repères ①②③ remplacés par des badges numérotés, car ils décalaient les lignes du code ;
- alignement des numéros de ligne de l'éditeur ;
- mise à jour de l'en-tête après la réussite ;
- précision, dans le Design System, du fond sur lequel chaque couleur de texte doit être lue, après une alerte de contraste.

### Améliorations par rapport à la version précédente

- Le Design System couvre désormais l'expérience complète d'un niveau, et plus seulement la navigation : lecture, manipulation, code, validation et retour à la carte.
- Ajout d'un thème clair pensé pour les longues sessions de lecture, et d'une typographie dédiée au texte et au code.
- La pile, auparavant simple motif du décor (les piliers de l'archipel), devient un outil pédagogique précis et réutilisable, qui reprend le même motif de blocs.
- La réussite d'un chapitre est reliée aux animations de la carte (fanion, déplacement du marqueur, déverrouillage).

---

## État final du Design System

| Groupe | Composants |
| --- | --- |
| Pages pédagogiques | PageCours, PageCoursMobile, Laboratoire, EditeurC, DefiChapitre, DefiReussite, KitPedagogique |
| Direction retenue · Archipel | AccueilArchipel, AccueilArchipelMobile, AtlasArchipel, MarqueurTete, PointNiveau |
| Archives | AccueilForet (A), AccueilKernel (B) |

- **Thèmes de couleur :** `archipel` (sombre, retenu), `archipel-clair` (pages), `foret` et `kernel` (archives).
- **Ressources graphiques :** `archipel-fond.png` et `archipel-atlas.png`, plus les trois cartes de la première exploration en archives.

Ce journal a été rédigé à partir de la conversation de conception, sans modifier le Design System.
