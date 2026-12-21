#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 4);
    empiler(&p, 7);
    printf("%d\n", depiler(&p));
    empiler(&p, 2);
    empiler(&p, 9);
    printf("%d\n", depiler(&p));
    printf("%d\n", sommet(&p));
    return 0;
}
