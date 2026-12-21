# Pédagogie : plan et règles de contenu

## Progression

- De **3 à 10 chapitres**. Chaque chapitre a un objectif que l'on peut vérifier, par exemple « savoir insérer… » et non « découvrir… ».
- Chaque chapitre s'appuie uniquement sur les précédents. Les prérequis extérieurs sont annoncés sur la page d'accueil.
- Chaque chapitre se termine par un **défi**, dont la réussite débloque le suivant. Le dernier chapitre porte le **défi final**, qui mobilise l'ensemble.
- Durée indicative (`min` dans `site.js`) : de 10 à 40 minutes par chapitre.
- Le niveau (par défaut L2) règle le vocabulaire, les prérequis supposés et la difficulté des exercices. Il ne change pas la rigueur.

## Noyau obligatoire

Le site entier doit couvrir chacune de ces parties. Elles se répartissent entre les chapitres et ne forment pas un gabarit à répéter dans chaque chapitre.

1. **Objectifs et prérequis.**
2. **Intuition** : une image ou une analogie, avec l'endroit **exact** où elle cesse d'être valable.
3. **Définition précise** : vocabulaire, invariants, conventions de représentation en C.
4. **Représentation visuelle** : au moins une figure SVG par idée structurante.
5. **Opérations ou fonctionnement**, un élément à la fois, avec du code C commenté. La complexité est donnée et justifiée lorsqu'elle a un sens.
6. **Erreurs fréquentes et cas limites** : valeur vide ou nulle, premier et dernier élément, débordement, pointeur `NULL`, libération de la mémoire. Utiliser l'encadré « Erreur fréquente ».
7. **Exercices gradués**, du plus facile au plus difficile, avec des indices progressifs et une **correction détaillée** masquable.
8. **Synthèse** : ce qu'il faut retenir, en fin de site, avec les liens entre les chapitres.

Le reste est facultatif, selon la pertinence pour la notion : implémentations comparées, applications, variantes, preuve de correction, historique. Ne remplis pas une partie qui n'a pas de sens pour la notion : explique plutôt pourquoi.

## Règles de contenu

- **Exactitude d'abord.** Les définitions, les complexités, le comportement du C et les comportements indéfinis doivent être exacts. Dans le doute, choisis la formulation prudente et vraie.
- Pour chaque structure ou idée, va de l'intuition à la représentation, puis à l'opération, au code et aux pièges.
- **Code C** :
  - Le code est en C11 et compile sans avertissement avec `-Wall -Wextra -Werror -pedantic`.
  - Il est commenté là où le *pourquoi* n'est pas évident.
  - Les identifiants sont en français, cohérents d'un chapitre à l'autre.
  - Chaque `malloc` est vérifié ou commenté et a son `free`.
  - Un programme complet se trouve dans `code/` et se télécharge depuis la page.
  - Un extrait est recopié tel quel depuis un fichier de `code/`.
- **Figures** :
  - Elles sont en SVG dans le HTML, avec `role="img"` et un `aria-label` qui décrit vraiment ce que la figure montre.
  - Une figure fixe montre chaque étape importante d'une opération (avant, pendant, après).
  - Elles restent lisibles à 375 px : aucun texte coupé ou superposé, aucun trait sur une étiquette (`references/pages.md`).
  - Les couleurs passent par les variables du thème, pour rester lisibles en clair comme en sombre (`references/pages.md`).
- **Exercices et défis** :
  - L'énoncé est précis : données, résultat attendu, contraintes.
  - Une contrainte de méthode (récursif, terminal, sans boucle…) est vérifiée par le défi, ou annoncée comme non vérifiée (`references/activites.md`).
  - Les indices vont du plus général au plus précis ; le dernier met sur la voie sans donner la solution.
  - La correction explique la démarche, pas seulement le résultat. Elle traite les cas limites.
  - Les retours d'erreur expliquent *pourquoi* une réponse est fausse et ce qu'elle révèle.
- **Laboratoires** : à garder pour la manipulation directe d'une structure ou d'un mécanisme. Chacun a un équivalent fixe, une figure et une explication de chaque opération, lisible sans JavaScript.
- Pas d'emoji décoratif, pas d'empilement de blocs encadrés, pas de remplissage. Un encadré seulement pour « À retenir », « Erreur fréquente » ou « Bon à savoir ».
- Langue : français soigné, phrases courtes, termes définis à leur première apparition.

## Documents de cours fournis

Ils priment pour :
- le vocabulaire, les notations et les conventions, comme les noms de fonctions ou la représentation choisie ;
- le périmètre.

Reprends leurs conventions dans le code. N'en recopie pas de longs passages : reformule et illustre. Signale dans le rapport final toute erreur que tu y crois présente, sans la corriger en silence.
