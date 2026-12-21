#include <stdio.h>

int somme(int n)
{
    if (n == 0)
        return 0;
    return n + somme(n - 1);
}

/* Programme de test de la correction du défi 1 : mêmes cas que dans la page. */
int main(void)
{
    printf("%d\n", somme(0));
    printf("%d\n", somme(1));
    printf("%d\n", somme(10));
    printf("%d\n", somme(50));
    return 0;
}
