# ADR-010 — Navigation par carte, interactivité pédagogique et usage ponctuel de Claude Design

- Statut : acceptée (validée par l'étudiant le 18/12/2026)
- Date : 18/12/2026
- Origine : choix de conception [C] de l'étudiant, après la [synthèse de la baseline v0](../synthese-baseline-v0.md)

## Contexte

La baseline v0 montre que l'IA produit déjà de bons contenus sans skill, mais dans des sites à l'ergonomie inégale et sans identité propre commune. L'étudiant veut une plateforme distinctive, où l'on progresse et où l'on manipule les structures, et non un site de cours de plus.

Ce choix vient d'une vision de l'étudiant : la baseline n'a pas démontré qu'une carte ou une simulation améliore l'apprentissage.

## Décision

1. **Navigation par carte en pixel art.** Les chapitres sont des niveaux reliés par un chemin. Un marqueur (tête de personnage et flèche) indique le niveau actuel ; un mini-défi débloque le suivant ; un mode de révision libre ouvre tout. Les pages de cours restent sobres.
2. **Interactivité pédagogique.** Des laboratoires permettent de manipuler les structures, et certains exemples C modifiables pilotent une simulation visuelle. Cette simulation n'est jamais présentée comme une compilation. La technique sera choisie par prototypage.
3. **Claude Design, ponctuellement.** Il sert uniquement à concevoir le design system et le prototype. Claude Code réalise ensuite l'implémentation. Les composants sont livrés avec le skill, qui n'en dépend pas pour générer un site.
4. **Évaluation séparée.** Les nouveautés ont leurs propres critères ; la grille v1.2 et la baseline ne changent pas.
5. **Développement progressif, comparaison unique.** Les composants sont testés techniquement au fur et à mesure ; les essais comparatifs officiels attendent que toutes les exigences validées de la V1 soient intégrées. Ce point remplace le découpage v1.x / v2.0 du cahier des charges (§4) et du protocole (§6) pour l'interactivité.
6. **Composants génériques.** Le skill fournit des composants composables qu'il adapte à chaque notion, sans cours ni simulateur complet prédéfini pour les notions évaluées.

Le détail des exigences est dans les [spécifications V1](../specifications-v1.md).

## Options écartées

- **Site de cours classique (menu et pages)** : sans identité, proche de ce que produit déjà la v0.
- **Véritable jeu vidéo** (personnage piloté, moteur physique, plateformes) : coûteux et détourne de l'apprentissage.
- **Claude Design à chaque génération** : dépendance externe, contraire à l'autonomie du skill et à la comparabilité des essais.
- **Laisser l'IA recréer carte et design à chaque site** : résultats inégaux et coût élevé ; c'est là que se concentrent les défauts de la v0.

## Conséquences

- Le skill devient nettement plus lourd : composants à concevoir, tester et maintenir.
- Les cours, le code et les corrections doivent rester lisibles sans JavaScript, sans blocage.
- Les contradictions avec les décisions antérieures (K1 à K6) sont tranchées dans les [spécifications](../specifications-v1.md), section 5.
- L'apport de chaque fonctionnalité ne pourra pas être mesuré séparément : la comparaison porte sur la V1 entière.
- Les demandes faites à Claude Design devront être conservées à l'identique pour le rapport (exigence E8).
