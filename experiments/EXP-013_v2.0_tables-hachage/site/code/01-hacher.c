#include <stdio.h>
#include "hachage.h"

int main(void)
{
    /* Indice de quelques clés dans une table de CAPACITE = 7 cases */
    int cle = 3;
    while (cle <= 31) {
        printf("cle %d -> case %d\n", cle, hacher(cle));
        cle += 4;
    }
    return 0;
}
