#ifndef COMPTEUR_H
#define COMPTEUR_H

#include <stdbool.h>

/* Type opaque : le client sait que « struct Compteur » existe,
   mais pas ce qu'elle contient. Il ne manipule que des Compteur *. */
typedef struct Compteur Compteur;

/* Crée un compteur valant 0, qui ne pourra pas dépasser limite.
   Renvoie NULL si limite < 0 ou si la mémoire manque.
   Le compteur créé doit être rendu avec compteur_detruire. */
Compteur *compteur_creer(int limite);

/* Ajoute 1 et renvoie true ; renvoie false, sans rien modifier,
   si la limite est atteinte. Précondition : c != NULL. */
bool compteur_incrementer(Compteur *c);

/* Valeur actuelle. Précondition : c != NULL. */
int compteur_valeur(const Compteur *c);

/* Remet la valeur à 0. Précondition : c != NULL. */
void compteur_remettre_a_zero(Compteur *c);

/* Libère le compteur. Accepte NULL. Après l'appel, c ne doit plus servir. */
void compteur_detruire(Compteur *c);

#endif
