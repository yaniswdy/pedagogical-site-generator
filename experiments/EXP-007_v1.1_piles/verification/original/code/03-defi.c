#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

/* Précondition : pile != NULL.
   Libère la cellule du sommet et renvoie le nouveau sommet. */
Cellule *retirer(Cellule *pile)
{
    Cellule *dessous = pile->suivant;   /* à lire AVANT free */
    free(pile);
    return dessous;
}

/* Programme de test : les deux essais du défi, dans l'ordre. */
int main(void)
{
    Cellule *pile = NULL;              /* essai « trois éléments » */
    empiler_c(&pile, 1);
    empiler_c(&pile, 2);
    empiler_c(&pile, 3);
    pile = retirer(pile);
    printf("%d\n", sommet_c(pile));
    vider_c(&pile);

    empiler_c(&pile, 7);               /* essai « un seul élément » */
    pile = retirer(pile);
    printf("%d\n", est_vide_c(pile));
    return 0;
}
