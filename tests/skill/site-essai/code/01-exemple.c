#include <stdio.h>
#include "compte.h"

int main(void)
{
    Compte c;
    ouvrir(&c, 100);
    deposer(&c, 30);
    deposer(&c, 50);
    if (!deposer(&c, 40)) {
        printf("refus\n");
    }
    printf("%d\n", solde(&c));
    return 0;
}
