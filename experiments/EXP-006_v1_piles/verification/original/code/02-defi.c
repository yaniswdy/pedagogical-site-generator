#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 4);
    empiler(&p, 9);
    depiler(&p);
    empiler(&p, 7);
    empiler(&p, 2);
    while (!est_vide(&p)) {
        printf("%d\n", depiler(&p));
    }
    return 0;
}
