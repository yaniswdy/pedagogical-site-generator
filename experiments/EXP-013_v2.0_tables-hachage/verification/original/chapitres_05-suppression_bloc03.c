#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

bool est_present(Table *t, int cle)
{
    return lire_case(t, hacher(cle)) == cle;
}