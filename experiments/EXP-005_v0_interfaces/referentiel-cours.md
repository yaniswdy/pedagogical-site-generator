# Référentiel du cours — « interfaces » (EXP-005)

Fourni par l'étudiant d'après son cours universitaire, le 18/12/2026, et consigné ici **avant toute lecture du site généré**.

**Usage** : référence pour l'évaluation manuelle seulement. Il n'a pas été transmis à l'IA génératrice (essai hors dépôt, prompt inchangé) et n'ajoute aucune exigence à la grille : un écart au cours est signalé, il n'est pas bloquant par lui-même.

## Définition

L'interface est l'ensemble des opérations permettant de manipuler une structure de données, indépendamment de sa représentation en mémoire.

## Notions abordées

1. Distinction entre type abstrait de données, interface, représentation et implémentation.
2. Séparation entre les opérations proposées au programme utilisateur et leur réalisation interne.
3. Encapsulation des données par des fonctions contrôlées.
4. Même interface avec différentes représentations (tableau ou liste chaînée).
5. Contrats des opérations : paramètres, comportement attendu, réussite, échec, préservation de l'état.
6. Vérification des indices, prévention des accès hors limites.
7. Mémoire : allocations, initialisation, libérations.
8. Distinction entre une valeur manipulée et un statut de réussite ou d'échec.
9. Possession et emprunt de données, conséquences de la copie d'un pointeur.

## Exemple central : vecteur de taille fixe

Structure contenant un pointeur vers les données et un entier pour la taille ; **non redimensionnable**.

| Opération | Contrat |
|---|---|
| `creation_vecteur(taille)` | crée le vecteur, retourne son adresse ou `NULL` en cas d'échec ; cases non initialisées |
| `modifier_vecteur(v, val, position)` | 1 si réussite, 0 si l'indice est invalide, sans modifier le vecteur en cas de refus |
| `valeur_vecteur(v, position)` | valeur de la case, ou -1 si l'indice est invalide (ambigu : -1 peut être une valeur stockée) |
| `initialiser_vecteur(v)` | met toutes les cases à zéro sans modifier la taille |

Cas limites : tailles négatives ou nulles, indices négatifs ou supérieurs ou égaux à la taille, échecs d'allocation, préservation des données après une opération refusée.

## Hors programme

- Types opaques et dissimulation de la structure : simple prolongement, non demandé.
- Tables de pointeurs de fonctions et simulation du polymorphisme : absentes du cours.

## Classement des écarts

- **Erreur scientifique** : affirmation fausse. Inscrite au registre des erreurs.
- **Omission pédagogique** : notion du cours absente du site. Signalée à part.
- **Approfondissement valide** : contenu juste qui dépasse le programme. Signalé à part, sans pénalité en soi.
