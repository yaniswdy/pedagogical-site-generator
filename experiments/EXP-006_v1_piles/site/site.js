/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "piles-l2-c",
  "course": { "subject": "Structures de données · Langage C", "title": "Les piles" },
  "levels": [
    { "id": "lifo", "page": "chapitres/01-lifo.html", "title": "Le principe de la pile", "kind": "Cours, laboratoire et défi", "min": 20,
      "text": "Prédire l'état d'une pile après une suite d'empilements et de dépilements.", "points": ["Dernier entré, premier sorti", "Les opérations du type abstrait", "Préconditions"] },
    { "id": "tableau", "page": "chapitres/02-tableau.html", "title": "Une pile dans un tableau", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Écrire et utiliser les opérations d'une pile rangée dans un tableau de taille fixe.", "points": ["La structure Pile et son invariant", "Chaque opération en O(1)", "Combiner les opérations"] },
    { "id": "limites", "page": "chapitres/03-limites.html", "title": "Cas limites et erreurs", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Protéger chaque opération contre la pile vide, la pile pleine et la pile non initialisée.", "points": ["Pile vide et pile pleine", "Comportements indéfinis", "Tester avant d'agir"] },
    { "id": "usages", "page": "chapitres/04-usages.html", "title": "Résoudre des problèmes avec une pile", "kind": "Cours, exercices et défi", "min": 35,
      "text": "Reconnaître un problème qui se résout avec une pile et écrire l'algorithme.", "points": ["Inverser un ordre", "Expressions postfixées et parenthèses", "Pile auxiliaire"] },
    { "id": "chainee", "page": "chapitres/05-chainee.html", "title": "Une pile chaînée", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Implémenter une pile sans capacité fixe avec des cellules allouées par malloc, et tout libérer.", "points": ["Cellules et pointeurs", "malloc et free à chaque opération", "Comparer les deux implémentations"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Synthèse et défi final", "kind": "Synthèse et défi final", "min": 30,
      "text": "Trier une pile avec une seule pile auxiliaire, en mobilisant tout le parcours.", "points": ["Ce qu'il faut retenir", "Invariant de boucle", "Tri par piles"] }
  ]
};
