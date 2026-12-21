#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 3);
    return 0;
}
