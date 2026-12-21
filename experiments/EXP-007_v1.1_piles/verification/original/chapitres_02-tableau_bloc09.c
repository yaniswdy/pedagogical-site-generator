#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

bool empiler_deux(Pile *p, int a, int b)
{
    if (p->taille + 2 > CAPACITE) {
        return false;          /* pas deux cases libres : on ne touche à rien */
    }
    empiler(p, a);             /* ces deux appels réussissent forcément */
    empiler(p, b);
    return true;
}