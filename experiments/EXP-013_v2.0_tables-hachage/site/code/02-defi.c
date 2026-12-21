#include <stdio.h>

int indice(int cle, int m)
{
    int r = cle % m;
    if (r < 0) {
        r += m;
    }
    return r;
}

int main(void)
{
    printf("%d\n", indice(10, 7));
    printf("%d\n", indice(0, 7));
    printf("%d\n", indice(6, 7));
    printf("%d\n", indice(-3, 7));
    printf("%d\n", indice(-10, 7));
    printf("%d\n", indice(-7, 7));
    printf("%d\n", indice(-1, 10));
    printf("%d\n", indice(25, 10));
    return 0;
}
