#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include "file.h"

bool retirer_en_tete(FileChainee *f)
{
    if (f->tete == NULL) {
        return false;
    }
    Maillon *ancien = f->tete;
    f->tete = ancien->suivant;
    free(ancien);
    f->taille--;
    return true;
}
