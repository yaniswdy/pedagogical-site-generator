/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "listes-chainees-l2",
  "course": { "subject": "Structures de données · Langage C", "title": "Les listes chaînées" },
  "levels": [
    { "id": "cellule", "page": "chapitres/01-cellule.html", "title": "Du tableau à la cellule", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Savoir représenter une liste chaînée en C et la lire en suivant ses liens.", "points": ["Limites du tableau", "La structure Cellule", "NULL marque la fin"] },
    { "id": "parcours", "page": "chapitres/02-parcours.html", "title": "Parcourir une liste", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Savoir écrire un parcours itératif ou récursif et en donner le coût.", "points": ["Le curseur", "Condition d'arrêt", "Coût O(n)"] },
    { "id": "insertion", "page": "chapitres/03-insertion.html", "title": "Insérer une cellule", "kind": "Cours, laboratoire, simulation et défi", "min": 35,
      "text": "Savoir insérer en tête et en queue, et modifier la tête depuis une fonction.", "points": ["Ordre des affectations", "Double pointeur ou tête renvoyée", "O(1) contre O(n)"] },
    { "id": "suppression", "page": "chapitres/04-suppression.html", "title": "Supprimer et libérer", "kind": "Cours, laboratoire, simulation et défi", "min": 35,
      "text": "Savoir retirer des cellules sans perdre la chaîne ni la mémoire.", "points": ["Cellule précédente", "Lire avant free", "Fuites et pointeurs pendants"] },
    { "id": "variantes", "page": "chapitres/05-variantes.html", "title": "Variantes et comparaison", "kind": "Cours, exercice et défi", "min": 25,
      "text": "Savoir choisir entre tableau, liste simple, liste double ou circulaire.", "points": ["Pointeur de queue", "Liste doublement chaînée", "Tableau des coûts"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Synthèse et défi final", "kind": "Synthèse, exercice et défi final", "min": 35,
      "text": "Savoir combiner parcours et modification des liens pour inverser une liste en place.", "points": ["Ce qu'il faut retenir", "Insertion triée", "Inverser une liste"] }
  ]
};
