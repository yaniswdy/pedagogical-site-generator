#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int nombre_sondages(Table *t, int cle)
{
    int depart = hacher(cle);
    int k = 0;
    while (k < CAPACITE) {
        int c = lire_case(t, (depart + k) % CAPACITE);
        k++;
        if (c == cle || c == VIDE) {
            return k;
        }
    }
    return k;
}