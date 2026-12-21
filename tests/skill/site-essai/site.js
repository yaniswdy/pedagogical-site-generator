/* Site d'essai du skill : notion neutre, hors notions évaluées. */
window.Site = {
  "id": "essai-skill-compte",
  "course": { "subject": "Essai · Langage C", "title": "Un compte plafonné" },
  "levels": [
    { "id": "bases", "page": "chapitres/01-bases.html", "title": "Ouvrir et déposer", "kind": "Cours et défi", "min": 5, "text": "Lire un programme qui manipule un compte.", "points": ["Cours", "Code modifiable", "Défi"] },
    { "id": "labo", "page": "chapitres/02-labo.html", "title": "Manipuler un compte", "kind": "Laboratoire et défi", "min": 5, "text": "Déposer et voir le refus au plafond.", "points": ["Laboratoire", "Défi"] },
    { "id": "fonction", "page": "chapitres/03-fonction.html", "title": "Écrire une fonction", "kind": "Défi final", "min": 5, "text": "Calculer ce qu'il reste avant le plafond.", "points": ["Défi"] }
  ]
};
