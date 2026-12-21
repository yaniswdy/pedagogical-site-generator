#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);
    enfiler(&f, 4);
    enfiler(&f, 7);
    enfiler(&f, 1);
    defiler(&f);
    enfiler(&f, 9);
    defiler(&f);
    printf("%d\n", premier(&f));
    return 0;
}
