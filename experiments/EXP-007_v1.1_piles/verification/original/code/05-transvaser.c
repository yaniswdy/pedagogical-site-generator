#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile a;
    Pile b;
    initialiser(&a);
    initialiser(&b);
    for (int i = 1; i <= 4; i++) {
        empiler(&a, i);               /* a : 1 2 3 4, avec 4 au sommet */
    }
    while (!est_vide(&a)) {
        empiler(&b, depiler(&a));     /* le sommet de a passe sur b */
    }
    printf("sommet de b : %d\n", sommet(&b));   /* 1 : l'ordre est inversé */
    return 0;
}
