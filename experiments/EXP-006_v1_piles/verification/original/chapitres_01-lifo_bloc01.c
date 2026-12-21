#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 3);
    empiler(&p, 8);
    depiler(&p);
    empiler(&p, 5);
    empiler(&p, 1);
    depiler(&p);
    depiler(&p);
    printf("%d\n", sommet(&p));
    return 0;
}
