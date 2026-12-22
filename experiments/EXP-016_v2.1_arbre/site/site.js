/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "arbres-binaires-c-l2",
  "course": { "subject": "Structures de données · Langage C", "title": "Les arbres binaires" },
  "levels": [
    { "id": "vocabulaire", "page": "chapitres/01-vocabulaire.html", "title": "Qu'est-ce qu'un arbre ?", "kind": "Cours, exercice et défi", "min": 20,
      "text": "Nommer les éléments d'un arbre et calculer profondeur, hauteur et taille sur un dessin.", "points": ["Racine, feuilles, sous-arbres", "Profondeur et hauteur", "Arbre binaire"] },
    { "id": "representation", "page": "chapitres/02-representation.html", "title": "Représenter un arbre en C", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Construire un arbre binaire en mémoire avec des nœuds alloués et des pointeurs.", "points": ["struct Noeud", "nouveau_noeud et NULL", "Pièges de pointeurs"] },
    { "id": "parcours", "page": "chapitres/03-parcours.html", "title": "Parcourir un arbre", "kind": "Cours, simulation, exercices et défi", "min": 30,
      "text": "Dérouler et programmer les parcours préfixe, infixe, suffixe et en largeur.", "points": ["Récursion sur les sous-arbres", "Trois ordres en profondeur", "Parcours en largeur"] },
    { "id": "mesures", "page": "chapitres/04-mesures.html", "title": "Mesurer un arbre", "kind": "Cours, simulation, exercice et défi", "min": 30,
      "text": "Écrire des fonctions récursives qui calculent taille, hauteur et nombre de feuilles.", "points": ["Cas de base NULL", "Coût en O(n)", "Pile d'appels"] },
    { "id": "abr", "page": "chapitres/05-abr.html", "title": "Arbres binaires de recherche", "kind": "Cours, laboratoire, exercices et défi", "min": 40,
      "text": "Chercher et insérer dans un ABR en exploitant sa propriété d'ordre.", "points": ["Propriété d'ordre", "Recherche et insertion en O(h)", "Arbre dégénéré"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Libérer, vérifier, synthétiser", "kind": "Cours, simulation, synthèse et défi final", "min": 35,
      "text": "Libérer un arbre sans erreur et vérifier qu'un arbre est un ABR.", "points": ["Libération en suffixe", "Invariant global", "Synthèse"] }
  ]
};
