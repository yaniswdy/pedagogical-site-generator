#include <stdio.h>
#include <stdlib.h>
#include "pile.h"

/* Précondition : pile != NULL.
   Libère la cellule du sommet et renvoie le nouveau sommet. */
Cellule *retirer(Cellule *pile)
{
    return pile->suivant;
}
