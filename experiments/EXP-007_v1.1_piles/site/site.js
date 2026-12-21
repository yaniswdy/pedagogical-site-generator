/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "piles-l2-c",
  "course": { "subject": "Structures de données · Langage C", "title": "Les piles" },
  "levels": [
    { "id": "lifo", "page": "chapitres/01-lifo.html", "title": "Le principe LIFO", "kind": "Cours, laboratoire et défi", "min": 20,
      "text": "Savoir prédire l'état d'une pile après une suite d'empilements et de dépilements.", "points": ["Dernier entré, premier sorti", "Les cinq opérations", "Préconditions"] },
    { "id": "tableau", "page": "chapitres/02-tableau.html", "title": "Une pile dans un tableau", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Savoir écrire en C une pile de capacité fixe et respecter son invariant.", "points": ["Champ taille et invariant", "Pile pleine, pile vide", "Coût constant"] },
    { "id": "chainee", "page": "chapitres/03-chainee.html", "title": "Une pile chaînée", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Savoir empiler et dépiler des cellules allouées avec malloc, sans fuite ni accès à une mémoire libérée.", "points": ["Cellules et pointeurs", "malloc et free", "Tableau ou chaînage"] },
    { "id": "appels", "page": "chapitres/04-appels.html", "title": "La pile d'appels", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Savoir suivre les cadres d'appel d'une fonction récursive et s'en servir comme pile implicite.", "points": ["Cadres d'appel", "Récursivité", "Débordement de pile"] },
    { "id": "algos", "page": "chapitres/05-algos.html", "title": "Algorithmes avec une pile", "kind": "Cours, simulation et défi", "min": 35,
      "text": "Savoir résoudre un problème avec une pile : inverser, vérifier un parenthésage, évaluer une expression.", "points": ["Pile auxiliaire", "Parenthésage", "Notation postfixée"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Synthèse et défi final", "kind": "Synthèse et défi final", "min": 40,
      "text": "Savoir trier une pile à l'aide d'une seule pile auxiliaire.", "points": ["Ce qu'il faut retenir", "Invariant de boucle", "Trier une pile"] }
  ]
};
