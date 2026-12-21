#include <stdio.h>
#include "pile.h"

int vider_et_sommer(Pile *p)
{
    int somme = 0;
    somme += depiler(p);
    return somme;
}
