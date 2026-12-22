# Conception artistique (Claude Design, 18/12/2026)

Trace de la conception du design system de la V1, pour le rapport. Cadre : [ADR-010](../decisions/ADR-010-carte-interactivite-claude-design.md) (Claude Design sert seulement à la conception initiale) et [spécifications V1](../specifications-v1.md).

**Choix final : direction C, L'Archipel des Piliers**, validée définitivement par l'étudiant avec les interfaces pédagogiques.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| [export-original/design-system-archipel.zip](export-original/design-system-archipel.zip) | Export complet de Claude Design. **Ne jamais le modifier** : le socle de la V1 sera une copie adaptée, dans un autre dossier |
| [prompts-claude-design.md](prompts-claude-design.md) | Les trois demandes à l'identique, leurs réalisations, et la comparaison entre le prototype et la version livrée |
| [etapes/](etapes/) | Page du design system imprimée en PDF à trois moments. Une seule page très haute par fichier : zoomer pour lire |
| [captures/](captures/) | Écrans des trois directions, puis de la version améliorée |

Le ZIP a été renommé sans changer son contenu (nom d'origine : `Pedagogical Site Generator — Design System.zip`). Empreinte SHA-256 :

```text
a2d1561939acd1fdade4709ed721da8d5022e241a4fc791893cde447d3224c0b
```

Les PDF et les captures ont aussi été renommés. Seule modification des PDF : le nom de l'auteur a été effacé de leurs métadonnées le 22/12/2026, sans toucher au contenu des pages.

## Démarche

Heures relevées dans les PDF.

| Étape | Trace | Résultat |
|---|---|---|
| 1. Explorer (20 h 02) | [PDF](etapes/etape-1_trois-directions.pdf) | Trois directions sur le même écran d'accueil |
| 2. Choisir et améliorer (23 h 17) | [PDF](etapes/etape-2_archipel-ameliore.pdf) | Direction C seule développée : carte modulaire, mobile, animations |
| 3. Étendre aux cours (23 h 47) | [PDF](etapes/etape-3_pages-pedagogiques.pdf) | Écrans Cours, Laboratoire, Code et Défi |

## Étape 1 : les trois directions

Les trois cartes ont la même organisation, le même tracé et les mêmes huit niveaux (« Les piles en C »). La comparaison porte donc uniquement sur la direction artistique.

| | A. Le Val des Cairns | B. Plateau Kernel | C. L'Archipel des Piliers (retenue) |
|---|---|---|---|
| Univers | Naturel : vallée, forêts, rivière | Technologique : avant-poste dans un désert | Fantastique : îles, ponts de cordes, ruines |
| Idée de pile | Cairns (piles de pierres) | Conteneurs empilés | Piliers de blocs empilés |
| Panneaux | Parchemin, bord brun crénelé | Console graphite, équerres ambre | Pierre sombre, double filet d'or |
| Titres et texte | Pixelify Sans, Literata | Silkscreen, IBM Plex Mono | Jacquard 24, EB Garamond |
| Coiffe du marqueur | Bonnet à pompon | Casque audio | Capuche de lin |
| Capture | [A](captures/1-direction-A_val-des-cairns.png) | [B](captures/1-direction-B_plateau-kernel.png) | [C](captures/1-direction-C_archipel-des-piliers.png) |

A et B restent dans l'export comme archives ; elles ne seront pas reprises dans le socle.

### Raisons du choix de C

Formulées par l'étudiant :

- Une identité visuelle originale, immersive et éloignée des interfaces génériques générées par IA.
- Une palette de couleurs élégante et cohérente.
- Une représentation naturelle de la progression pédagogique à travers les îles et les ponts.
- Un univers fantastique mature, adapté à des étudiants universitaires.
- Un meilleur équilibre entre esthétique, lisibilité et immersion, selon son appréciation visuelle.
- La possibilité de réutiliser les ressources graphiques pour différentes notions.

**Limite** : ce choix résulte d'une comparaison subjective des trois prototypes. Il ne constitue pas une mesure expérimentale.

## Étape 2 : améliorations de la direction C

Comparaison de la [première version](captures/1-direction-C_archipel-des-piliers.png) et de la version améliorée ([ordinateur](captures/2-archipel-ameliore_ordinateur.png), [mobile, carte](captures/2-archipel-ameliore_mobile-carte.png), [mobile, aperçu](captures/2-archipel-ameliore_mobile-apercu.png)).

| Première version | Version améliorée |
|---|---|
| Carte peinte d'un seul bloc, prévue pour 8 niveaux au plus | Carte composée à l'exécution : fond, 7 îles, 6 arbres, 12 monuments, chemin calculé |
| Aperçu à mi-hauteur, qui cache le pont du dernier niveau | Aperçu ancré en bas, qui change de côté s'il couvre un niveau |
| Niveau 08 semblable aux autres | Défi final distinct : île haute, cascades, sanctuaire, badge cerclé d'or |
| Marqueur peu contrasté | Visage et capuche redessinés, déplacement animé sur le chemin |
| Ordinateur seulement | Version mobile : carte panoramique et feuille d'aperçu |
| Marqueur flottant et anneaux animés | Mer, vent, lumières, déverrouillage, entrée dans un chapitre ; tout s'arrête avec « réduire les animations » |

## Étape 3 : pages pédagogiques

Quatre écrans plus sobres que la carte : **Cours, Laboratoire, Code, Défi**, avec un thème clair et un thème sombre. Le bandeau de l'écran Code annonce une simulation, jamais une compilation. Les règles détaillées (typographie, couleurs, animations, accessibilité) sont dans le `README.md` de l'export.

Les fonctionnalités de ces écrans sont celles d'un **prototype** : contenu limité aux piles, liens simulés, progression non sauvegardée, score fixe. L'intégration les a remplacées en gardant l'apparence : voir [Prototype et version livrée](prompts-claude-design.md#prototype-et-version-livrée).

## Demandes adressées à Claude Design

Texte exact et réalisations : [prompts-claude-design.md](prompts-claude-design.md), d'après le journal récupéré auprès de Claude Design et fourni par l'étudiant le 22/12/2026.

| Demande | Objet |
|---|---|
| Étape 1 | Explorer trois directions artistiques pour la carte |
| Étape 2 | Retenir la direction C et perfectionner la carte |
| Étape 3 | Concevoir les pages pédagogiques d'un niveau |
