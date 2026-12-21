#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    for (int i = 1; i <= 5; i++) {
        empiler(&p, i);                /* 1 au fond, 5 au sommet */
    }
    while (!est_vide(&p)) {
        printf("%d\n", depiler(&p));   /* le dernier entré sort le premier */
    }
    return 0;
}
