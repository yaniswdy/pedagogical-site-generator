#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);
    enfiler(&f, 3);
    enfiler(&f, 8);
    return 0;
}
