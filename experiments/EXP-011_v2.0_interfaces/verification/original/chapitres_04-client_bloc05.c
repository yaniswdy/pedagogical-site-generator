#include <stdio.h>
#include "pile.h"

/* Renvoie le nombre d'occurrences de v dans p.
   Postcondition : p contient les mêmes éléments, dans le même ordre. */
int pile_compter(Pile *p, int v)
{
    int n = 0;
    while (!pile_est_vide(p)) {
        if (pile_depiler(p) == v) {
            n++;
        }
    }
    return n;
}
