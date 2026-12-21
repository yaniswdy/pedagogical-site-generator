#include <stdio.h>

/* Renvoie x puissance n, pour n >= 0 (le résultat doit tenir dans un int).
   Mesure qui décroît : n. Elle diminue de 1 à chaque appel et reste >= 0,
   donc le cas de base n == 0 est atteint après exactement n appels. */
int puissance(int x, int n)
{
    if (n == 0)                       /* x^0 = 1, même pour x = 0 par convention */
        return 1;
    return x * puissance(x, n - 1);   /* x^n = x * x^(n-1) */
}

int main(void)
{
    printf("%d\n", puissance(2, 10));
    printf("%d\n", puissance(3, 0));
    printf("%d\n", puissance(-2, 3));
    return 0;
}
