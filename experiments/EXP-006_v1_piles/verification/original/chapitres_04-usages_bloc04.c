#include <stdio.h>
#include "pile.h"

void copier(Pile *src, Pile *dst)
{
    while (!est_vide(src)) {
        empiler(dst, depiler(src));
    }
}
