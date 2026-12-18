
#include <limits.h>
#include <stdbool.h>

/* Vrai si toutes les clés de a sont dans [mini, maxi] et si a est un ABR.
   On utilise des bornes larges (long) pour pouvoir représenter -inf et +inf. */
bool est_abr_rec(Arbre a, long mini, long maxi) {
    if (a == NULL) return true;
    if (a->cle < mini || a->cle > maxi) return false;
    return est_abr_rec(a->gauche, mini, (long)a->cle - 1)
        && est_abr_rec(a->droit, (long)a->cle + 1, maxi);
}

bool est_abr(Arbre a) {
    return est_abr_rec(a, LONG_MIN, LONG_MAX);
}
