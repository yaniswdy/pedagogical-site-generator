#include <stdio.h>
#include <stdbool.h>
#include <stdlib.h>
#include "abr.h"

/* Vrai si toutes les clés de a sont strictement entre min et max
   et si chaque sous-arbre respecte la même règle, avec des bornes resserrées. */
bool est_abr(Noeud *a, int min, int max)
{
    if (a == NULL) {
        return true;
    }
    if (a->cle <= min || a->cle >= max) {
        return false;
    }
    return est_abr(a->gauche, min, a->cle) && est_abr(a->droit, a->cle, max);
}