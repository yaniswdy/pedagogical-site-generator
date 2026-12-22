/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "tables-de-hachage-l2",
  "course": { "subject": "Algorithmique · Langage C", "title": "Les tables de hachage" },
  "levels": [
    { "id": "idee", "page": "chapitres/01-idee.html", "title": "L'idée : calculer où ranger", "kind": "Cours, code et défi", "min": 25,
      "text": "Savoir calculer l'indice d'une clé avec une fonction de hachage, y compris pour une clé négative.", "points": ["Adressage direct", "Fonction de hachage", "Collisions"] },
    { "id": "fonctions", "page": "chapitres/02-fonctions.html", "title": "Bien choisir sa fonction", "kind": "Cours, code et défi", "min": 25,
      "text": "Savoir juger une fonction de hachage et choisir la taille de la table.", "points": ["Répartition uniforme", "Taille première", "Clés textuelles"] },
    { "id": "chainage", "page": "chapitres/03-chainage.html", "title": "Résoudre les collisions par chaînage", "kind": "Cours et défi de code", "min": 35,
      "text": "Savoir insérer, chercher et supprimer dans une table à listes chaînées.", "points": ["Alvéoles et maillons", "Insertion en tête", "Libération"] },
    { "id": "sondage", "page": "chapitres/04-sondage.html", "title": "Adressage ouvert : le sondage linéaire", "kind": "Cours, laboratoire et défi", "min": 30,
      "text": "Savoir prévoir la case où le sondage linéaire range et retrouve une clé.", "points": ["Séquence de sondage", "Table pleine", "Grappes"] },
    { "id": "suppression", "page": "chapitres/05-suppression.html", "title": "Supprimer en adressage ouvert", "kind": "Cours, laboratoire et défi", "min": 25,
      "text": "Savoir supprimer une clé sans rendre les autres introuvables.", "points": ["Pierres tombales", "Réutilisation des cases"] },
    { "id": "bilan", "page": "chapitres/06-bilan.html", "title": "Performances et défi final", "kind": "Cours, synthèse et défi final", "min": 40,
      "text": "Savoir relier facteur de charge et coût, et utiliser une table pour compter des occurrences.", "points": ["Facteur de charge", "Redimensionnement", "Synthèse"] }
  ]
};
