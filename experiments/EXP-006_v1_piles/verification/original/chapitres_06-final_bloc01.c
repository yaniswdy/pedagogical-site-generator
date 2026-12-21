#include <stdio.h>
#include "pile.h"

void trier(Pile *p)
{
    Pile aux;
    initialiser(&aux);
    while (!est_vide(p)) {
        empiler(&aux, depiler(p));
    }
    while (!est_vide(&aux)) {
        empiler(p, depiler(&aux));
    }
}
