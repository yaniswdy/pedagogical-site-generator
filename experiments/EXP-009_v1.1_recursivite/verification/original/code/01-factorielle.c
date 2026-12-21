#include <stdio.h>

/* Renvoie n! pour 0 <= n <= 12 (13! dépasse un int de 32 bits). */
int factorielle(int n)
{
    if (n == 0)                      /* cas de base : 0! = 1, sans appel */
        return 1;
    return n * factorielle(n - 1);   /* appel récursif sur n - 1, plus petit */
}

int main(void)
{
    printf("%d\n", factorielle(0));
    printf("%d\n", factorielle(5));
    return 0;
}
