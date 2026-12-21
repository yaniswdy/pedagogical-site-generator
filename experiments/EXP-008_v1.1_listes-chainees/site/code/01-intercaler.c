#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

int main(void)
{
    Cellule *a = creer_cellule(3);
    Cellule *b = creer_cellule(5);
    Cellule *c = creer_cellule(8);
    Cellule *d = creer_cellule(4);
    if (a == NULL || b == NULL || c == NULL || d == NULL) {
        free(a);
        free(b);
        free(c);
        free(d);
        return 1;
    }
    a->suivant = b;
    b->suivant = c;
    afficher(a);

    /* Intercaler d entre a et b. */
    d->suivant = a->suivant;    /* 1. d pointe vers b (lu dans a) */
    a->suivant = d;             /* 2. a pointe désormais vers d */
    afficher(a);

    liberer(&a);                /* libère les quatre cellules */
    return 0;
}
