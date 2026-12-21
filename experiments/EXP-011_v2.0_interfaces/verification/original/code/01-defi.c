#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    pile_initialiser(&p);
    pile_empiler(&p, 3);
    pile_empiler(&p, 8);
    pile_empiler(&p, 6);

    /* solution du défi : quatre appels, uniquement par l'interface */
    pile_depiler(&p);
    pile_depiler(&p);
    pile_empiler(&p, 6);
    pile_empiler(&p, 8);

    /* contrôle : on affiche du sommet vers le fond */
    while (!pile_est_vide(&p)) {
        printf("%d\n", pile_depiler(&p));
    }
    return 0;
}
