#include <stdio.h>
#include "pile.h"

int main(void)
{
    Cellule *pile = NULL;   /* pile vide : aucun sommet */
    printf("vide : %d\n", est_vide_c(pile));
    empiler_c(&pile, 3);
    return 0;
}
