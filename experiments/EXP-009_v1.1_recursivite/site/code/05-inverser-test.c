#include <stdio.h>

int inverser(int n, int acc)
{
    if (n == 0)
        return acc;
    return inverser(n / 10, acc * 10 + n % 10);
}

/* Programme de test de la correction du défi 5 : mêmes cas que dans la page. */
int main(void)
{
    printf("%d\n", inverser(1234, 0));
    printf("%d\n", inverser(7, 0));
    printf("%d\n", inverser(0, 0));
    printf("%d\n", inverser(1200, 0));
    return 0;
}
