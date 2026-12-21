#include <stdio.h>

int pgcd(int a, int b)
{
    if (b == 0)
        return a;
    return pgcd(b, a % b);
}

/* Programme de test de la correction du défi 3 : mêmes cas que dans la page. */
int main(void)
{
    printf("%d\n", pgcd(48, 18));
    printf("%d\n", pgcd(7, 0));
    printf("%d\n", pgcd(0, 5));
    printf("%d\n", pgcd(17, 5));
    return 0;
}
