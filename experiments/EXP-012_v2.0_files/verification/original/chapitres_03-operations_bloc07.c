#include <stdio.h>
#include "file.h"

int indice_dernier(File *f)
{
    return (f->tete + f->taille - 1) % CAPACITE;
}