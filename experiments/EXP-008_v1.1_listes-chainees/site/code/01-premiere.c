#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

int main(void)
{
    /* Trois cellules allouées sur le tas, encore isolées. */
    Cellule *a = malloc(sizeof(Cellule));
    Cellule *b = malloc(sizeof(Cellule));
    Cellule *c = malloc(sizeof(Cellule));
    if (a == NULL || b == NULL || c == NULL) {
        free(a);                /* free(NULL) ne fait rien : c'est sans risque */
        free(b);
        free(c);
        return 1;
    }
    a->valeur = 3;
    b->valeur = 5;
    c->valeur = 8;

    /* Le chaînage : chaque cellule connaît l'adresse de la suivante. */
    a->suivant = b;
    b->suivant = c;
    c->suivant = NULL;          /* NULL marque la fin de la liste */

    Cellule *liste = a;         /* la liste, c'est l'adresse de sa tête */
    printf("%d\n", liste->valeur);
    printf("%d\n", liste->suivant->valeur);
    printf("%d\n", liste->suivant->suivant->valeur);

    free(c);                    /* chaque malloc a son free */
    free(b);
    free(a);
    return 0;
}
