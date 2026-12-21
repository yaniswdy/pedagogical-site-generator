#include <stdio.h>
#include "compte.h"

int restant(Compte *c)
{
    return c->plafond - solde(c);
}

int main(void)
{
    Compte a;
    Compte b;
    ouvrir(&a, 100);
    deposer(&a, 30);
    ouvrir(&b, 10);
    printf("%d\n", restant(&a));
    printf("%d\n", restant(&b));
    return 0;
}
