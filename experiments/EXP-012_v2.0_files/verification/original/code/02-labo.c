#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);
    enfiler(&f, 5);
    enfiler(&f, 8);
    enfiler(&f, 2);
    return 0;
}
