#include <stdio.h>
#include "pile.h"

int pile_somme_en_vidant(Pile *p)
{
    int somme = 0;
    while (!pile_est_vide(p)) {
        somme += pile_depiler(p);
    }
    return somme;
}