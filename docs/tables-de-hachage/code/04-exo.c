#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10, 100);
    inserer(&t, 17, 170);
    inserer(&t, 4, 40);
    inserer(&t, 24, 240);   /* hacher(24) = 3 ; 3, 4 et 5 occupées : case 6 */
    printf("%d\n", sondages(&t, 24));
    return 0;
}
