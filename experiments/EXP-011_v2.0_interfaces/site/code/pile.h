#ifndef PILE_H
#define PILE_H

#include <stdbool.h>

/* Nombre maximal d'entiers qu'une pile peut contenir. */
#define PILE_CAPACITE 6

/* Une pile d'entiers de capacité bornée.
   Les champs sont visibles : le compilateur du client doit connaître la
   taille de la structure pour qu'il puisse écrire « Pile p; ».
   Convention : le code client ne lit ni ne modifie jamais ces champs,
   il passe toujours par les fonctions ci-dessous.
   Invariant : 0 <= taille <= PILE_CAPACITE ; donnees[0] est le fond,
   donnees[taille - 1] est le sommet. */
typedef struct {
    int donnees[PILE_CAPACITE];
    int taille;
} Pile;

/* Rend la pile vide. À appeler avant toute autre opération.
   Précondition : p != NULL. */
void pile_initialiser(Pile *p);

/* Vrai si la pile ne contient aucun élément. */
bool pile_est_vide(const Pile *p);

/* Vrai si la pile contient PILE_CAPACITE éléments. */
bool pile_est_pleine(const Pile *p);

/* Nombre d'éléments de la pile. */
int pile_taille(const Pile *p);

/* Place v au sommet et renvoie true.
   Si la pile est pleine : renvoie false et ne modifie rien. */
bool pile_empiler(Pile *p, int v);

/* Retire le sommet et renvoie sa valeur.
   Précondition : la pile n'est pas vide. */
int pile_depiler(Pile *p);

/* Renvoie la valeur du sommet sans le retirer.
   Précondition : la pile n'est pas vide. */
int pile_sommet(const Pile *p);

#endif
