#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    int i;
    pile_initialiser(&p);

    /* 7 tentatives pour une capacité de 6 : la dernière est refusée */
    for (i = 1; i <= 7; i++) {
        if (pile_empiler(&p, 10 * i)) {
            printf("empile %d\n", 10 * i);
        } else {
            printf("refus pour %d\n", 10 * i);
        }
    }

    /* on ne dépile que tant que la précondition « non vide » est vraie */
    while (!pile_est_vide(&p)) {
        printf("depile %d\n", pile_depiler(&p));
    }
    return 0;
}
