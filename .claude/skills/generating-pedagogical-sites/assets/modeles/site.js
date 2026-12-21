/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "{{identifiant-unique-du-site}}",
  "course": { "subject": "{{Matière · Langage C}}", "title": "{{Titre du cours}}" },
  "levels": [
    { "id": "{{id-court}}", "page": "chapitres/01-{{id-court}}.html", "title": "{{Titre du chapitre}}", "kind": "{{Cours, laboratoire et défi}}", "min": 20,
      "text": "{{Une phrase : ce que l'étudiant saura faire.}}", "points": ["{{Point 1}}", "{{Point 2}}", "{{Point 3}}"] }
  ]
};
