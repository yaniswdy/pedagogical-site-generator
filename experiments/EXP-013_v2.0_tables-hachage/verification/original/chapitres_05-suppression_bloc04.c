#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

bool est_present(Table *t, int cle)
{
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int c = lire_case(t, (depart + k) % CAPACITE);
        if (c == cle) {
            return true;
        }
        if (c == VIDE) {
            return false;
        }
    }
    return false;
}