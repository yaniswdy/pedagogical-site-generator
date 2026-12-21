#include <stdio.h>
#include "compte.h"

int main(void)
{
    Compte c;
    ouvrir(&c, 100);
    deposer(&c, 20);
    deposer(&c, 50);
    printf("%d\n", solde(&c));
    return 0;
}
