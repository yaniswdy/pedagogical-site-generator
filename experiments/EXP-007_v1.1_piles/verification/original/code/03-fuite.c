#include <stdio.h>
#include "pile.h"

int main(void)
{
    Cellule *pile = NULL;
    empiler_c(&pile, 1);
    empiler_c(&pile, 2);
    empiler_c(&pile, 3);
    printf("%d\n", depiler_c(&pile));
    pile = NULL;   /* ERREUR volontaire : il fallait appeler vider_c(&pile) */
    printf("%d\n", est_vide_c(pile));
    return 0;
}
