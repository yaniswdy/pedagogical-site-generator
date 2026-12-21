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
    empiler(&p, 8);
    while (!est_vide(&p)) {
        printf("%d\n", depiler(&p));
    }
    return 0;
}
