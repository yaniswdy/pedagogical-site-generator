#include <stdio.h>
#include "file.h"

int somme(File *f)
{
    int s = 0;
    while (!est_vide(f)) {
        s += premier(f);
        defiler(f);
    }
    return s;
}
