/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "recursivite-l2-c",
  "course": { "subject": "Algorithmique · Langage C", "title": "La récursivité" },
  "levels": [
    { "id": "principe", "page": "chapitres/01-principe.html", "title": "Penser récursivement", "kind": "Cours, code modifiable et défi", "min": 25,
      "text": "Écrire une fonction récursive simple en identifiant son cas de base et son appel récursif.", "points": ["Cas de base et appel récursif", "Factorielle", "Somme des chiffres"] },
    { "id": "pile", "page": "chapitres/02-pile.html", "title": "La pile d'appels", "kind": "Cours, laboratoire et défi", "min": 30,
      "text": "Prévoir l'ordre d'exécution et d'affichage d'une fonction récursive grâce à la pile d'appels.", "points": ["Cadres d'appel", "Descente et remontée", "Débordement de pile"] },
    { "id": "terminaison", "page": "chapitres/03-terminaison.html", "title": "Terminaison et correction", "kind": "Cours, code modifiable et défi", "min": 30,
      "text": "Justifier qu'une fonction récursive se termine et calcule le bon résultat.", "points": ["Mesure qui décroît", "Preuve par récurrence", "PGCD d'Euclide"] },
    { "id": "multiple", "page": "chapitres/04-multiple.html", "title": "Récursivité multiple et coût", "kind": "Cours, code modifiable et défi", "min": 35,
      "text": "Dessiner l'arbre des appels et estimer le coût d'une fonction récursive.", "points": ["Fibonacci et son arbre", "Tours de Hanoï", "Puissance rapide"] },
    { "id": "terminale", "page": "chapitres/05-terminale.html", "title": "Récursivité terminale", "kind": "Cours, code modifiable et défi", "min": 30,
      "text": "Écrire une version récursive terminale avec un accumulateur, puis la traduire en boucle.", "points": ["Accumulateur", "Appel terminal", "Passage à l'itératif"] },
    { "id": "listes", "page": "chapitres/06-listes.html", "title": "Listes chaînées et défi final", "kind": "Cours, code modifiable, synthèse et défi final", "min": 40,
      "text": "Parcourir, transformer et libérer une liste chaînée par des fonctions récursives.", "points": ["Structure récursive", "Parcours et libération", "Défi final : supprimer"] }
  ]
};
