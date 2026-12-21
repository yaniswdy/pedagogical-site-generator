#ifndef PILE_H
#define PILE_H

#include <stdbool.h>

#define CAPACITE 6

/* Pile d'entiers rangée dans un tableau de taille fixe. */
typedef struct {
    int donnees[CAPACITE]; /* donnees[0] est le fond, donnees[nb - 1] le sommet */
    int nb;                /* nombre d'éléments : 0 <= nb <= CAPACITE */
} Pile;

void initialiser(Pile *p);
bool est_vide(Pile *p);
bool est_pleine(Pile *p);
int taille(Pile *p);
bool empiler(Pile *p, int v);
int depiler(Pile *p);
int sommet(Pile *p);

/* Pile d'entiers rangée dans une liste chaînée : la pile est un pointeur
   vers la cellule du sommet, NULL si la pile est vide. */
typedef struct Cellule {
    int valeur;
    struct Cellule *suivant; /* cellule juste en dessous, NULL pour le fond */
} Cellule;

bool est_vide_liste(Cellule *pile);
bool empiler_liste(Cellule **pile, int v);
int depiler_liste(Cellule **pile);
int sommet_liste(Cellule *pile);

#endif
