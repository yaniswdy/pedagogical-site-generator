/* pile.h : deux implémentations d'une pile d'entiers.
   - Pile    : les éléments sont rangés dans un tableau de taille fixe ;
   - Cellule : les éléments sont des cellules chaînées par des pointeurs. */
#ifndef PILE_H
#define PILE_H

#include <stdbool.h>

/* ---------- Pile dans un tableau (chapitre 2) ---------- */

#define CAPACITE 6

typedef struct {
    int donnees[CAPACITE]; /* donnees[0] est le fond de la pile */
    int taille;            /* nombre d'éléments ; le sommet est donnees[taille - 1] */
} Pile;

void initialiser(Pile *p);
bool est_vide(const Pile *p);
bool est_pleine(const Pile *p);
bool empiler(Pile *p, int v);   /* false si la pile est pleine */
int depiler(Pile *p);           /* précondition : pile non vide */
int sommet(const Pile *p);      /* précondition : pile non vide */

/* ---------- Pile chaînée (chapitre 3) ---------- */

typedef struct Cellule {
    int valeur;
    struct Cellule *suivant;    /* la cellule située juste en dessous */
} Cellule;

/* Une pile chaînée est un pointeur vers la cellule du sommet ; NULL = pile vide. */
bool est_vide_c(const Cellule *pile);
bool empiler_c(Cellule **pile, int v);  /* false si malloc échoue */
int depiler_c(Cellule **pile);          /* précondition : pile non vide */
int sommet_c(const Cellule *pile);      /* précondition : pile non vide */
void vider_c(Cellule **pile);           /* libère toutes les cellules */

#endif
