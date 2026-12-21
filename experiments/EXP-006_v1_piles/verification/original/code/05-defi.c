#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

void liberer_liste(Cellule *c)
{
    while (c != NULL) {
        Cellule *suivant = c->suivant;  /* sauvegarder le lien AVANT free */
        free(c);
        c = suivant;
    }
}

int main(void)
{
    Cellule *pile = NULL;
    empiler_liste(&pile, 1);
    empiler_liste(&pile, 2);
    empiler_liste(&pile, 3);
    liberer_liste(pile);
    pile = NULL;                        /* l'ancienne adresse n'est plus valable */
    printf("liberee\n");

    Cellule *vide = NULL;
    liberer_liste(vide);
    printf("liberee\n");

    Cellule *seule = NULL;
    empiler_liste(&seule, 7);
    liberer_liste(seule);
    seule = NULL;
    printf("liberee\n");
    return 0;
}
