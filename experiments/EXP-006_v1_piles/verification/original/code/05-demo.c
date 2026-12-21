#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

int main(void)
{
    Cellule *pile = NULL;              /* pile vide : aucune cellule, aucun malloc */
    empiler_liste(&pile, 10);
    empiler_liste(&pile, 20);
    empiler_liste(&pile, 30);          /* pile -> 30 -> 20 -> 10 -> NULL */
    printf("sommet : %d\n", sommet_liste(pile));
    printf("depile : %d\n", depiler_liste(&pile));
    while (!est_vide_liste(pile)) {    /* libérer les cellules restantes */
        depiler_liste(&pile);
    }
    return 0;
}
