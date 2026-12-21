#include <stdio.h>
#include "pile.h"

/* Renvoie le nombre d'occurrences de v dans p.
   Postcondition : p contient les mêmes éléments, dans le même ordre. */
int pile_compter(Pile *p, int v)
{
    Pile aux;
    int n = 0;
    pile_initialiser(&aux);
    while (!pile_est_vide(p)) {
        int x = pile_depiler(p);
        if (x == v) {
            n++;
        }
        pile_empiler(&aux, x);
    }
    while (!pile_est_vide(&aux)) {
        pile_empiler(p, pile_depiler(&aux));
    }
    return n;
}