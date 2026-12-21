#include <stdbool.h>
#include <stdio.h>

/* Pour n >= 0 : n diminue de 2 et finit à 0 (n pair) ou à 1 (n impair). */
bool est_pair(int n)
{
    if (n == 0)
        return true;
    if (n == 1)
        return false;
    return est_pair(n - 2);
}

int main(void)
{
    printf("%d\n", est_pair(0));
    printf("%d\n", est_pair(1));
    printf("%d\n", est_pair(10));
    printf("%d\n", est_pair(7));
    return 0;
}
