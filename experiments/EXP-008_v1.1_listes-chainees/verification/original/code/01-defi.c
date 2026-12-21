#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

int main(void)
{
    Cellule *x = malloc(sizeof(Cellule));
    Cellule *y = malloc(sizeof(Cellule));
    Cellule *z = malloc(sizeof(Cellule));
    if (x == NULL || y == NULL || z == NULL) {
        free(x);
        free(y);
        free(z);
        return 1;
    }
    x->valeur = 1;
    y->valeur = 2;
    z->valeur = 3;
    x->suivant = z;
    z->suivant = y;
    y->suivant = NULL;
    Cellule *liste = x;
    printf("%d %d %d\n", liste->valeur, liste->suivant->valeur, liste->suivant->suivant->valeur);
    free(x);
    free(y);
    free(z);
    return 0;
}
