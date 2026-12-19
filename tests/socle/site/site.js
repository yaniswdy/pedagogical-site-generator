/* Site de démonstration : contenus réduits, pour tester la navigation et la progression. */
window.Site = {
  id: 'demo-piles',
  course: { subject: 'Démonstration · Langage C', title: 'Les piles en C' },
  levels: [
    {"id": "principe", "page": "chapitres/01-principe.html", "title": "Le principe de la pile", "kind": "Cours et défi", "min": 8, "text": "Dernier entré, premier sorti : la règle qui définit une pile.", "points": ["Sommet et base", "Ordre de sortie"]},
    {"id": "empiler", "page": "chapitres/02-empiler.html", "title": "Empiler", "kind": "Cours et défi", "min": 8, "text": "Ajouter une valeur au sommet, après avoir vérifié la place.", "points": ["Tester la capacité", "Écrire puis avancer"]},
    {"id": "depiler", "page": "chapitres/03-depiler.html", "title": "Dépiler", "kind": "Cours et défi", "min": 8, "text": "Retirer la valeur du sommet, sans lire une pile vide.", "points": ["Tester la pile vide", "Reculer puis lire"]},
    {"id": "final", "page": "chapitres/04-final.html", "title": "Le défi final", "kind": "Défi", "min": 5, "text": "Suivre une pile d'appel en appel, du début à la fin.", "points": ["Toutes les opérations"]}
  ]
};
