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
    return 0;
}
