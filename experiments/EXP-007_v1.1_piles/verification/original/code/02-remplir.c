#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    int i = 1;
    while (empiler(&p, i * 10)) {   /* s'arrête au premier refus : pile pleine */
        i++;
    }
    printf("taille = %d, pleine = %d\n", p.taille, est_pleine(&p));
    while (!est_vide(&p)) {         /* vide la pile : du sommet vers le fond */
        printf("%d\n", depiler(&p));
    }
    return 0;
}
