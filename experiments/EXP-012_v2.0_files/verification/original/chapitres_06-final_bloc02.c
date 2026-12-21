#include <stdio.h>
#include "file.h"

int survivant(int n, int k)
{
    File f;
    initialiser(&f);
    for (int i = 1; i <= n; i++) {
        enfiler(&f, i);
    }
    /* à compléter : éliminer jusqu'à ce qu'il ne reste qu'une personne */
    return premier(&f);
}
