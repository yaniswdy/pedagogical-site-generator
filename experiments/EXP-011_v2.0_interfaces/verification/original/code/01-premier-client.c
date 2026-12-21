#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;                     /* le client réserve la place d'une pile */
    pile_initialiser(&p);       /* puis la prépare par l'interface */

    pile_empiler(&p, 4);
    pile_empiler(&p, 7);
    pile_empiler(&p, 2);
    printf("taille : %d\n", pile_taille(&p));
    printf("sommet : %d\n", pile_sommet(&p));

    printf("retire : %d\n", pile_depiler(&p));
    printf("sommet : %d\n", pile_sommet(&p));
    printf("taille : %d\n", pile_taille(&p));
    return 0;
}
