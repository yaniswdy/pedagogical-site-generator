#include <stdio.h>

/* x puissance n pour n >= 0, en O(log n) multiplications :
   x^n = (x^(n/2))^2 si n est pair, x * (x^(n/2))^2 si n est impair. */
int puissance_rapide(int x, int n)
{
    int moitie;
    if (n == 0)
        return 1;
    moitie = puissance_rapide(x, n / 2);   /* UN seul appel, dont on réutilise le résultat */
    if (n % 2 == 0)
        return moitie * moitie;
    return x * moitie * moitie;
}

int main(void)
{
    printf("%d\n", puissance_rapide(2, 10));
    printf("%d\n", puissance_rapide(3, 5));
    printf("%d\n", puissance_rapide(5, 0));
    printf("%d\n", puissance_rapide(2, 30));
    return 0;
}
