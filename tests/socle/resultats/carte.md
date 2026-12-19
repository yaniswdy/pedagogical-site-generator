# Résultats des tests de la carte

Produit par `node tests/socle/tester_carte.mjs` (Edge sans interface, fichiers locaux, réseau bloqué). **Aucun échec.**

## Mises en page

Distances en pixels d'art (carte de 480 × 270). Seuils : 50 px entre deux niveaux, 20 px entre le chemin et un niveau qu'il ne dessert pas.

| Niveaux | Tous sur un plateau | Plus petit écart | Croisements | Chemin au plus près d'un autre niveau | Sanctuaire au dernier niveau |
|---|---|---|---|---|---|
| 3 | oui | 123 px | 0 | 123 px | oui |
| 4 | oui | 91 px | 0 | 91 px | oui |
| 5 | oui | 87 px | 0 | 87 px | oui |
| 6 | oui | 56 px | 0 | 56 px | oui |
| 7 | oui | 56 px | 0 | 56 px | oui |
| 8 | oui | 56 px | 0 | 56 px | oui |
| 9 | oui | 56 px | 0 | 56 px | oui |
| 10 | oui | 56 px | 0 | 33 px | oui |

2 et 11 niveaux sont refusés avec un message explicite.

## Tailles d'écran

Pour chaque case, tous les niveaux sont sélectionnés un par un : le niveau est visible et cliquable, le titre, l'aperçu et son bouton sont entiers à l'écran, les détails dépliés restent lisibles, la carte remplit la fenêtre sans bande vide et ses pixels restent réguliers. « 10-long » reprend 10 niveaux avec des titres et des textes deux à trois fois plus longs.

| Écran | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 10-long |
|---|---|---|---|---|---|---|---|---|---|
| 320 × 568 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 375 × 667 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 390 × 844 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 667 × 375 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 844 × 390 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 768 × 1024 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1024 × 768 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1280 × 600 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1366 × 650 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1440 × 810 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1920 × 1080 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 412 × 915 (échelle 262.5 %) | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1536 × 864 (échelle 125 %) | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1536 × 730 (échelle 125 %) | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1440 × 900 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1600 × 900 | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 1707 × 960 (échelle 150 %) | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| 2560 × 1080 | ok | ok | ok | ok | ok | ok | ok | ok | ok |

## Clavier et animations

| Vérification | Résultat |
|---|---|
| 3 niveaux : Fin mène au défi final | ok |
| 3 niveaux : Début puis flèche droite | ok |
| 3 niveaux : Entrée ouvre le niveau | ok |
| 3 niveaux : Échap ramène à la carte | ok |
| 3 niveaux : le focus survit au changement de niveau | ok |
| 10 niveaux : Fin mène au défi final | ok |
| 10 niveaux : Entrée n'ouvre pas un niveau verrouillé | ok |
| 10 niveaux : Début puis flèche droite | ok |
| 10 niveaux : Entrée ouvre le niveau | ok |
| 10 niveaux : Échap ramène à la carte | ok |
| 10 niveaux : le focus survit au changement de niveau | ok |
| Tab parcourt les 10 niveaux | ok |
| animations réduites : la carte reste fixe | ok |
| animations réduites : le marqueur avance et le niveau suivant se débloque | ok |
| animations actives : la carte bouge | ok |
| animations actives : le marqueur avance et le niveau suivant se débloque | ok |
| Redimensionner la fenêtre change de mise en page | ok |
| Aucune erreur JavaScript | ok |
