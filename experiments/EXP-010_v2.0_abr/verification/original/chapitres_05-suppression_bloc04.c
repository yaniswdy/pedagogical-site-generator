#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

Noeud *supprimer_min(Noeud *a)
{
    if (a == NULL) {
        return NULL;
    }
    if (a->gauche == NULL) {
        Noeud *d = a->droit;
        free(a);
        return d;
    }
    a->gauche = supprimer_min(a->gauche);
    return a;
}