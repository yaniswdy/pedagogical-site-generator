#include <stdio.h>
#include <stdbool.h>
#include "abr.h"

bool appartient(Noeud *a, int cle)
{
    if (a == NULL) {
        return false;
    }
    if (cle == a->cle) {
        return true;
    }
    if (cle < a->cle) {
        return appartient(a->gauche, cle);
    }
    return appartient(a->droit, cle);
}