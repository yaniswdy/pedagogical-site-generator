#include <stdlib.h>
#include "liste.h"

Cellule *supprimer_tous(Cellule *liste, int v)
{
    /* 1. Tant que la tête contient v, on la retire : la tête change. */
    while (liste != NULL && liste->valeur == v) {
        Cellule *ancienne = liste;
        liste = liste->suivant;
        free(ancienne);
    }
    if (liste == NULL) {
        return NULL;
    }
    /* 2. La tête est gardée : on examine toujours la cellule qui SUIT prec. */
    Cellule *prec = liste;
    while (prec->suivant != NULL) {
        if (prec->suivant->valeur == v) {
            Cellule *cible = prec->suivant;
            prec->suivant = cible->suivant;   /* contourner, puis libérer */
            free(cible);
        } else {
            prec = prec->suivant;   /* n'avancer que si rien n'a été retiré */
        }
    }
    return liste;
}