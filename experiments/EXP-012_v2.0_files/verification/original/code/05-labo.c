#include <stdio.h>
#include "file.h"

int main(void)
{
    FileChainee f;
    fc_initialiser(&f);
    fc_enfiler(&f, 4);
    fc_vider(&f);
    return 0;
}
