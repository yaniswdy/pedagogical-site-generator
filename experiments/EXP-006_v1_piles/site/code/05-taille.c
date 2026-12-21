#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

int taille_liste(Cellule *pile)
{
    int n = 0;
    while (pile != NULL) {     /* pile est une copie locale : la modifier ne change pas la pile de l'appelant */
        n++;
        pile = pile->suivant;
    }
    return n;
}

int main(void)
{
    Cellule *pile = NULL;
    printf("%d\n", taille_liste(pile));
    empiler_liste(&pile, 4);
    empiler_liste(&pile, 8);
    empiler_liste(&pile, 15);
    printf("%d\n", taille_liste(pile));
    while (!est_vide_liste(pile)) {
        depiler_liste(&pile);
    }
    return 0;
}
