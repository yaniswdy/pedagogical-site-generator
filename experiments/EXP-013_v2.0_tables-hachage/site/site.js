/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "tables-de-hachage-l2",
  "course": { "subject": "Structures de données · Langage C", "title": "Les tables de hachage" },
  "levels": [
    { "id": "principe", "page": "chapitres/01-principe.html", "title": "Le principe du hachage", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Savoir calculer la case d'une clé et repérer une collision.", "points": ["Adressage direct", "Fonction de hachage", "Collisions inévitables"] },
    { "id": "fonctions", "page": "chapitres/02-fonctions.html", "title": "Choisir une fonction de hachage", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Savoir écrire une fonction de hachage correcte pour des entiers et des chaînes.", "points": ["Uniformité et capacité première", "Modulo des négatifs en C", "Hachage de chaînes"] },
    { "id": "chainage", "page": "chapitres/03-chainage.html", "title": "Collisions : le chaînage", "kind": "Cours, exercices et défi", "min": 30,
      "text": "Savoir insérer, chercher et supprimer dans une table à listes chaînées.", "points": ["Une liste par case", "Facteur de charge", "Libérer la mémoire"] },
    { "id": "sondage", "page": "chapitres/04-sondage.html", "title": "Le sondage linéaire", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Savoir prévoir la case où le sondage linéaire range une clé.", "points": ["Sondage linéaire", "Invariant de recherche", "Agrégats"] },
    { "id": "suppression", "page": "chapitres/05-suppression.html", "title": "Supprimer une clé", "kind": "Cours, laboratoire et défi", "min": 30,
      "text": "Savoir supprimer avec un marqueur et écrire une recherche correcte.", "points": ["Le piège de la case vidée", "Le marqueur SUPPRIME", "Recherche complète"] },
    { "id": "bilan", "page": "chapitres/06-bilan.html", "title": "Charge et rehachage", "kind": "Cours, synthèse et défi final", "min": 35,
      "text": "Savoir évaluer le coût d'une recherche et décider d'agrandir la table.", "points": ["Facteur de charge", "Rehachage", "Synthèse"] }
  ]
};
