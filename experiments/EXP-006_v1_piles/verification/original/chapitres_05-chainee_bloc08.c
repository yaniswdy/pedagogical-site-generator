#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

void liberer_liste(Cellule *c)
{
    free(c);
}
