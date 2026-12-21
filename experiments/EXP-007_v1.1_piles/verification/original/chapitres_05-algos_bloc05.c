#include <stdio.h>
#include "pile.h"

/* Précondition : p non vide. Renvoie l'élément du fond ; p est inchangée. */
int fond(Pile *p)
{
    return sommet(p);
}
