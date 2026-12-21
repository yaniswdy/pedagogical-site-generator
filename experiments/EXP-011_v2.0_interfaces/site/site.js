/* Configuration du site, en JSON strict (vérifiée par scripts/verifier_site.py). 3 à 10 niveaux ; le dernier est le défi final. */
window.Site = {
  "id": "interfaces-c-l2",
  "course": { "subject": "Programmation modulaire · Langage C", "title": "Les interfaces en C" },
  "levels": [
    { "id": "utiliser", "page": "chapitres/01-utiliser.html", "title": "Utiliser une interface", "kind": "Cours, laboratoire et défi", "min": 25,
      "text": "Savoir se servir d'un module par ses seules fonctions publiques, sans regarder son implémentation.", "points": ["Client, interface, implémentation", "Le module pile", "Appels sans toucher aux champs"] },
    { "id": "entete", "page": "chapitres/02-entete.html", "title": "Le fichier d'en-tête", "kind": "Cours, exercices et défi", "min": 30,
      "text": "Savoir écrire un fichier .h correct et expliquer la compilation séparée.", "points": ["Ce qui va dans le .h et dans le .c", "Garde d'inclusion", "Compilation séparée et static"] },
    { "id": "contrat", "page": "chapitres/03-contrat.html", "title": "Le contrat", "kind": "Cours, simulation et défi", "min": 30,
      "text": "Savoir écrire et respecter préconditions, postconditions et invariants.", "points": ["Pré- et postconditions", "Invariant de la pile", "Refus signalé ou assert"] },
    { "id": "client", "page": "chapitres/04-client.html", "title": "Écrire du code client", "kind": "Cours, laboratoire et défi", "min": 35,
      "text": "Savoir écrire des algorithmes qui ne reposent que sur l'interface.", "points": ["Piles auxiliaires", "Préserver l'état", "Coût via l'interface"] },
    { "id": "opaque", "page": "chapitres/05-opaque.html", "title": "Le type opaque", "kind": "Cours, exercices et défi", "min": 30,
      "text": "Savoir cacher la représentation d'un type et gérer sa durée de vie.", "points": ["Type incomplet", "Créer et détruire", "Ce que le compilateur refuse"] },
    { "id": "implementations", "page": "chapitres/06-implementations.html", "title": "Plusieurs implémentations", "kind": "Cours, synthèse et défi final", "min": 40,
      "text": "Savoir changer d'implémentation sans toucher au client, et tout mobiliser dans un défi final.", "points": ["Substitution à l'édition de liens", "Table de pointeurs de fonctions", "Défi final"] }
  ]
};
