#include <stdlib.h>
#include "liste.h"

Cellule *ajouter_queue(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;
    }
    c->valeur = v;
    c->suivant = NULL;
    /* à compléter : accrocher c à la fin de la liste */
    return liste;
}