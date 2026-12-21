#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    for (int i = 1; i <= 7; i++) {
        if (!empiler(&p, i * 10)) {          /* le 7e empilement est refusé */
            printf("refus : %d\n", i * 10);
        }
    }
    while (!est_vide(&p)) {                   /* tester AVANT de dépiler */
        printf("%d\n", depiler(&p));
    }
    return 0;
}
