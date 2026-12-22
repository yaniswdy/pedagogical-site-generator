/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "arbres-binaires-de-recherche",
  "course": { "subject": "Algorithmique · Langage C", "title": "Les arbres binaires de recherche" },
  "levels": [
    { "id": "intro", "page": "chapitres/01-intro.html", "title": "Qu'est-ce qu'un ABR ?", "kind": "Cours, code et défi", "min": 25,
      "text": "Reconnaître un arbre binaire de recherche et le représenter en C.", "points": ["Vocabulaire des arbres", "Propriété d'ABR", "struct Noeud"] },
    { "id": "recherche", "page": "chapitres/02-recherche.html", "title": "Rechercher une clé", "kind": "Cours, code et défi", "min": 30,
      "text": "Écrire la recherche, le minimum et le maximum, et donner leur coût.", "points": ["Descente guidée", "Coût en O(h)", "Version récursive"] },
    { "id": "insertion", "page": "chapitres/03-insertion.html", "title": "Insérer une clé", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Insérer une clé au bon endroit et prévoir la forme de l'arbre obtenu.", "points": ["Pointeur de pointeur", "Doublons", "Ordre d'insertion"] },
    { "id": "parcours", "page": "chapitres/04-parcours.html", "title": "Parcourir, mesurer, libérer", "kind": "Cours, code et défi", "min": 35,
      "text": "Parcourir un arbre récursivement pour l'afficher, le mesurer et le libérer.", "points": ["Préfixe, infixe, postfixe", "Taille et hauteur", "Libération postfixe"] },
    { "id": "suppression", "page": "chapitres/05-suppression.html", "title": "Supprimer une clé", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Supprimer une clé dans chacun des trois cas sans casser la propriété d'ABR.", "points": ["Feuille", "Un seul fils", "Deux fils : successeur"] },
    { "id": "final", "page": "chapitres/06-final.html", "title": "Complexité et défi final", "kind": "Cours, synthèse et défi final", "min": 40,
      "text": "Relier la hauteur au coût, et vérifier qu'un arbre est bien un ABR.", "points": ["Entre log n et n", "Arbres équilibrés", "Vérifier un ABR"] }
  ]
};
