#include <stdio.h>
#include <stdbool.h>
#include <stdlib.h>
#include "abr.h"

bool est_abr(Noeud *a, int min, int max)
{
    /* Premier essai, faux : il ne compare chaque nœud qu'à ses enfants. */
    if (a == NULL) {
        return true;
    }
    if (a->gauche != NULL && a->gauche->cle > a->cle) {
        return false;
    }
    if (a->droit != NULL && a->droit->cle < a->cle) {
        return false;
    }
    return est_abr(a->gauche, min, max) && est_abr(a->droit, min, max);
}
