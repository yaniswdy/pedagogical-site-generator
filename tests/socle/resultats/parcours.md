# Résultats des tests de navigation et de progression

Produit par `node tests/socle/tester_parcours.mjs` (Edge sans interface, réseau bloqué, site de démonstration `tests/socle/site/`). **Aucun échec.** Captures : [parcours.png](parcours.png).

## Parcours complet, fichiers locaux

| Vérification | Résultat |
|---|---|
| Premier affichage : seul le niveau 1 est ouvert | ok |
| Le niveau 2, verrouillé, ne s’ouvre pas | ok |
| La carte ouvre la page du chapitre | ok |
| Une seule section est affichée | ok |
| L’adresse reste propre | ok |
| Défi verrouillé : on est conduit à la prochaine section non lue | ok |
| Section suivante : le titre reçoit le focus | ok |
| Toutes les sections lues : le défi s’ouvre | ok |
| Une mauvaise réponse ne valide rien | ok |
| Une bonne réponse valide le niveau | ok |
| Niveau 1 terminé : le niveau 2 s’ouvre, le niveau 3 reste verrouillé | ok |
| L’écran de réussite annonce le niveau débloqué | ok |
| Retour sur la carte : seul le niveau 2 va s’ouvrir, l’animation part de l’état précédent | ok |
| Le niveau 2 se déverrouille et le marqueur le rejoint | ok |
| L’animation n’est pas rejouée au rechargement | ok |

## Fermeture et réouverture du navigateur

| Vérification | Résultat |
|---|---|
| La progression est retrouvée | ok |
| La section commencée est retrouvée | ok |
| Un chapitre ouvert directement retrouve aussi la progression | ok |

## Défi final

| Vérification | Résultat |
|---|---|
| Le dernier chapitre débloque le défi final | ok |
| L’écran annonce la fin du cours | ok |
| La carte marque les 4 niveaux terminés, 100 % | ok |

## Plusieurs onglets

| Vérification | Résultat |
|---|---|
| Un deuxième onglet voit la même progression | ok |

## Réinitialisation

| Vérification | Résultat |
|---|---|
| Refuser la confirmation ne change rien | ok |
| Accepter efface la progression | ok |
| L’autre onglet suit | ok |
| L’effacement est conservé | ok |

## Révision libre

| Vérification | Résultat |
|---|---|
| Tous les niveaux sont ouverts | ok |
| Le mode est conservé | ok |
| Le niveau 3 s’ouvre | ok |
| Le défi s’ouvre sans lire les sections | ok |
| Mode quitté : les verrous reviennent, l’acquis reste | ok |

## Isolation entre deux sites

| Vérification | Résultat |
|---|---|
| Une copie du même site, dans un autre dossier, repart de zéro | ok |
| La réinitialiser ne touche pas le premier site | ok |
| En ligne (serveur local) : parcours complet | ok |
| En ligne : aucune progression dans l’adresse | ok |
| En ligne : un second site sous la même adresse repart de zéro | ok |
| En ligne : une progression glissée dans un lien est ignorée | ok |

## Données abîmées

| Vérification | Résultat |
|---|---|
| Stockage : texte illisible | ok |
| Stockage : type inattendu | ok |
| Stockage : contenu piégé | ok |

## Stockage bloqué par le navigateur

| Vérification | Résultat |
|---|---|
| Le parcours complet reste possible | ok |
| Recharger la page ne perd rien | ok |
| La carte prévient que rien n’est enregistré | ok |
| La réinitialisation suit dans les pages | ok |
| En ligne aussi | ok |

## Stockage plein

| Vérification | Résultat |
|---|---|
| Le parcours complet reste possible | ok |

## Stockage séparé pour chaque page (simulé, comportement attendu de Firefox en fichiers locaux)

| Vérification | Résultat |
|---|---|
| Le parcours complet reste possible | ok |
| Rouvrir la carte retrouve la progression | ok |
| La réinitialisation l’emporte sur les anciennes données du chapitre | ok |

## Clavier

| Vérification | Résultat |
|---|---|
| Entrée ouvre le chapitre en cours | ok |
| Entrée sur « Révision libre » active le mode, garde le focus et n’ouvre pas le niveau | ok |
| Échap annule l’ouverture | ok |

## Retour arrière du navigateur

| Vérification | Résultat |
|---|---|
| La carte est à jour | ok |

## Petits écrans

| Vérification | Résultat |
|---|---|
| Carte 320 × 568 : boutons atteignables, niveaux visibles | ok |
| Chapitre 320 × 568 : pas de défilement horizontal | ok |
| Carte 390 × 844 : boutons atteignables, niveaux visibles | ok |
| Chapitre 390 × 844 : pas de défilement horizontal | ok |
| Carte 844 × 390 : boutons atteignables, niveaux visibles | ok |
| Chapitre 844 × 390 : pas de défilement horizontal | ok |
| Carte 768 × 1024 : boutons atteignables, niveaux visibles | ok |
| Chapitre 768 × 1024 : pas de défilement horizontal | ok |
| Carte 1024 × 768 : boutons atteignables, niveaux visibles | ok |
| Chapitre 1024 × 768 : pas de défilement horizontal | ok |
| Carte 1280 × 600 : boutons atteignables, niveaux visibles | ok |
| Chapitre 1280 × 600 : pas de défilement horizontal | ok |
| Carte 1366 × 650 : boutons atteignables, niveaux visibles | ok |
| Chapitre 1366 × 650 : pas de défilement horizontal | ok |
| Carte 1440 × 810 : boutons atteignables, niveaux visibles | ok |
| Chapitre 1440 × 810 : pas de défilement horizontal | ok |
| Carte 1920 × 1080 : boutons atteignables, niveaux visibles | ok |
| Chapitre 1920 × 1080 : pas de défilement horizontal | ok |

## Sans JavaScript

| Vérification | Résultat |
|---|---|
| Avec JavaScript : un seul sommaire, le sommaire statique est remplacé | ok |
| Accueil : les 4 chapitres sont en liens | ok |
| Chapitre : sommaire statique, un lien par section vers une ancre existante | ok |
| Chapitre : les liens du sommaire statique sont lus, avec le titre des sections | ok |
| Chapitre : toutes les sections, le code et le défi sont lisibles | ok |

## Erreurs

| Vérification | Résultat |
|---|---|
| Aucune erreur JavaScript | ok |
