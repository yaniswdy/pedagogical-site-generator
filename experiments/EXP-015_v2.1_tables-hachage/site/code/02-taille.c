#include <stdio.h>
#include "hachage.h"

int main(void)
{
    /* Des clés qui sont toutes des multiples de 10 :
       première colonne avec 10 cases, seconde avec 7 cases. */
    for (int cle = 10; cle <= 50; cle = cle + 10) {
        printf("%d %d\n", reduire(cle, 10), reduire(cle, 7));
    }
    return 0;
}
