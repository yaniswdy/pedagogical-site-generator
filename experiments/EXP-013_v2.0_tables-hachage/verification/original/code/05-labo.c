#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

int main(void)
{
    Table t;
    initialiser(&t);
    inserer(&t, 10);
    inserer(&t, 17);
    inserer(&t, 24);
    return 0;
}
