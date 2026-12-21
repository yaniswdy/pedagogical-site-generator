#include <stdio.h>
#include "pile.h"
#include "pile.h"   /* seconde inclusion : la garde PILE_H la rend vide */

int main(void)
{
    Pile p;
    pile_initialiser(&p);
    pile_empiler(&p, 1);
    printf("taille : %d\n", pile_taille(&p));
    return 0;
}
