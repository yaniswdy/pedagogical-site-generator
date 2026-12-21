/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "arbres-binaires-de-recherche-l2",
  "course": { "subject": "Algorithmique · Langage C", "title": "Arbres binaires de recherche" },
  "levels": [
    { "id": "definition", "page": "chapitres/01-definition.html", "title": "Définition et représentation", "kind": "Cours, simulation et défi", "min": 25,
      "text": "Reconnaître un ABR et le représenter en C avec des pointeurs.", "points": ["Vocabulaire des arbres", "Propriété d'ABR", "struct Noeud"] },
    { "id": "recherche", "page": "chapitres/02-recherche.html", "title": "Rechercher une clé", "kind": "Cours, laboratoire et défi", "min": 30,
      "text": "Chercher une clé, le minimum et le maximum en suivant un seul chemin.", "points": ["Recherche récursive et itérative", "Minimum, maximum", "Coût en O(h)"] },
    { "id": "insertion", "page": "chapitres/03-insertion.html", "title": "Insérer une clé", "kind": "Cours, laboratoire, exercice et défi", "min": 35,
      "text": "Insérer une clé à sa place et comprendre l'effet de l'ordre d'insertion.", "points": ["Pointeur de pointeur", "Nouvelle feuille", "Forme et ordre"] },
    { "id": "parcours", "page": "chapitres/04-parcours.html", "title": "Parcourir l'arbre", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Parcourir tout l'arbre et écrire des fonctions récursives sur sa structure.", "points": ["Préfixe, infixe, postfixe", "Taille et hauteur", "Libérer l'arbre"] },
    { "id": "suppression", "page": "chapitres/05-suppression.html", "title": "Supprimer une clé", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Supprimer une clé dans les trois cas sans briser l'invariant.", "points": ["Feuille, un enfant", "Deux enfants : successeur", "Libération"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Complexité et défi final", "kind": "Synthèse et défi final", "min": 40,
      "text": "Relier forme et coût, puis vérifier qu'un arbre est un ABR.", "points": ["Hauteur et coût", "Arbres dégénérés", "Défi : est_abr"] }
  ]
};
