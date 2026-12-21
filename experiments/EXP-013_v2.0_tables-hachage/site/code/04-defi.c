#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 11);
    inserer(&t, 3);
    printf("%d\n", lire_case(&t, 5));
    return 0;
}
