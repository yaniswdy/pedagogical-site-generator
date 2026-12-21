#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 5);
    empiler(&p, 6);
    empiler(&p, 7);
    depiler(&p);
    printf("%d %d\n", p.taille, p.donnees[2]); /* 7 est encore dans la case, mais hors de la pile */
    empiler(&p, 9);
    printf("%d %d\n", p.taille, p.donnees[2]); /* la case 2 est réécrite */
    return 0;
}
