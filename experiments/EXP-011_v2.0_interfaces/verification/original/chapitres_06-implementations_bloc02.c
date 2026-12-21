#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

bool pile_ramener(Pile *p, int v)
{
    Pile aux;
    bool trouve = false;
    pile_initialiser(&aux);
    /* 1. Dépiler jusqu'à trouver v (ou vider p) ; garder les autres dans aux. */
    while (!pile_est_vide(p) && !trouve) {
        int x = pile_depiler(p);
        if (x == v) {
            trouve = true;
        } else {
            pile_empiler(&aux, x);
        }
    }
    /* 2. Remettre les autres éléments dans leur ordre d'origine. */
    while (!pile_est_vide(&aux)) {
        pile_empiler(p, pile_depiler(&aux));
    }
    /* 3. Poser v au sommet : la place libérée à l'étape 1 garantit le succès. */
    if (trouve) {
        pile_empiler(p, v);
    }
    return trouve;
}