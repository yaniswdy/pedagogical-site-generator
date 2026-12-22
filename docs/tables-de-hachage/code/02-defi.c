#include <stdio.h>
#include "hachage.h"

int main(void)
{
    printf("%d %d\n", reduire(12, 10), reduire(12, 11));
    printf("%d %d\n", reduire(22, 10), reduire(22, 11));
    printf("%d %d\n", reduire(32, 10), reduire(32, 11));
    printf("%d %d\n", reduire(47, 10), reduire(47, 11));
    printf("%d %d\n", reduire(57, 10), reduire(57, 11));
    return 0;
}
