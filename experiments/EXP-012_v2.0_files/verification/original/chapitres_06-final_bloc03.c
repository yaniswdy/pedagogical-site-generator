#include <stdio.h>
#include "file.h"

int survivant(int n, int k)
{
    File f;
    initialiser(&f);
    for (int i = 1; i <= n; i++) {
        enfiler(&f, i);                /* le cercle 1, 2, ..., n */
    }
    while (longueur(&f) > 1) {
        for (int j = 1; j < k; j++) {  /* k - 1 personnes passent de la tête à la queue */
            int p = premier(&f);
            defiler(&f);
            enfiler(&f, p);
        }
        defiler(&f);                   /* la k-ième est éliminée */
    }
    return premier(&f);
}