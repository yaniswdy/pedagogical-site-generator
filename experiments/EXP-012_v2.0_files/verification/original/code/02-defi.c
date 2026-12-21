#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);
    enfiler(&f, 1);
    enfiler(&f, 2);
    enfiler(&f, 3);
    enfiler(&f, 4);
    enfiler(&f, 5);
    enfiler(&f, 6);
    defiler(&f);
    defiler(&f);
    defiler(&f);
    defiler(&f);
    defiler(&f);
    defiler(&f);
    enfiler(&f, 7);
    enfiler(&f, 8);
    enfiler(&f, 9);
    printf("%d %d\n", f.tete, f.taille);
    return 0;
}
