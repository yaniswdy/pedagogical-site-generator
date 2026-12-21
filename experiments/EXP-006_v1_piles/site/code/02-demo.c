#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);          /* p.nb = 0 : la pile est vide */
    empiler(&p, 10);
    empiler(&p, 20);
    empiler(&p, 30);          /* 30 est au sommet, dans donnees[2] */
    printf("taille : %d\n", taille(&p));
    printf("sommet : %d\n", sommet(&p));
    int x = depiler(&p);      /* x reçoit 30, nb repasse à 2 */
    printf("depile : %d\n", x);
    printf("taille : %d\n", taille(&p));
    return 0;
}
