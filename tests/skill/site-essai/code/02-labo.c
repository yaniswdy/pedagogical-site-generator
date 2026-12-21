#include <stdio.h>
#include "compte.h"

int main(void)
{
    Compte c;
    ouvrir(&c, 100);
    deposer(&c, 20);
    return 0;
}
