#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 1, 0);
    inserer(&t, 2, 0);
    inserer(&t, 15, 0);
    /* hacher(15) = 1 : la recherche de 15 examine les cases 1, 2 puis 3 */
    printf("%d\n", sondages(&t, 15));
    return 0;
}
