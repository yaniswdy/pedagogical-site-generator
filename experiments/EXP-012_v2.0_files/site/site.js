/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "les-files-l2",
  "course": { "subject": "Structures de données · Langage C", "title": "Les files" },
  "levels": [
    { "id": "intuition", "page": "chapitres/01-intuition.html", "title": "Premier entré, premier sorti", "kind": "Cours, laboratoire et défi", "min": 20,
      "text": "Savoir prévoir le contenu d'une file après une suite d'opérations.", "points": ["Tête et queue", "Les opérations de base", "File ou pile ?"] },
    { "id": "circulaire", "page": "chapitres/02-circulaire.html", "title": "Le tableau circulaire", "kind": "Cours, laboratoire et défi", "min": 30,
      "text": "Savoir où une file rangée dans un tableau place chaque élément.", "points": ["Pourquoi pas un simple tableau", "Le modulo", "Les invariants"] },
    { "id": "operations", "page": "chapitres/03-operations.html", "title": "Les opérations en C", "kind": "Cours, simulation et défi", "min": 35,
      "text": "Savoir écrire et justifier chaque opération en temps constant.", "points": ["Code commenté", "Complexité O(1)", "Erreurs fréquentes"] },
    { "id": "abstrait", "page": "chapitres/04-abstrait.html", "title": "La file comme type abstrait", "kind": "Cours, exercices et défi", "min": 25,
      "text": "Savoir parcourir une file sans la détruire, en n'utilisant que ses opérations.", "points": ["Interface et implémentation", "La rotation", "Parcours non destructif"] },
    { "id": "chainee", "page": "chapitres/05-chainee.html", "title": "La file chaînée", "kind": "Cours, laboratoire, simulation et défi", "min": 40,
      "text": "Savoir enfiler et défiler dans une file chaînée sans fuite ni pointeur pendant.", "points": ["Maillons et pointeurs", "Pointeur de queue", "Libération de la mémoire"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Applications et défi final", "kind": "Synthèse et défi final", "min": 35,
      "text": "Savoir utiliser une file pour résoudre un problème complet.", "points": ["Tourniquet", "Parcours en largeur", "Synthèse"] }
  ]
};
