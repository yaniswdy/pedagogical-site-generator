#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    pile_initialiser(&p);
    pile_empiler(&p, 5);
    pile_empiler(&p, 9);
    printf("%d\n", pile_depiler(&p));
    pile_empiler(&p, 1);
    pile_empiler(&p, 3);
    printf("%d\n", pile_sommet(&p));
    printf("%d\n", pile_taille(&p));
    return 0;
}
