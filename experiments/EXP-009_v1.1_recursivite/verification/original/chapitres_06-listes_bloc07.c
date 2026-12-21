#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

Maillon *supprimer(Maillon *l, int x)
{
    Maillon *reste;
    if (l == NULL)
        return NULL;
    reste = supprimer(l->suivant, x);
    if (l->valeur == x) {
        free(l);
        return reste;
    }
    l->suivant = reste;
    return l;
}