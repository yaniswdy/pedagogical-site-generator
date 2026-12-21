#include <stdio.h>
#include "abr.h"

int nb_feuilles(Noeud *a)
{
    if (a == NULL) {
        return 0;
    }
    if (a->gauche == NULL && a->droit == NULL) {
        return 1;
    }
    return nb_feuilles(a->gauche) + nb_feuilles(a->droit);
}