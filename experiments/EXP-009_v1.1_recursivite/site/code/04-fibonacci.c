#include <stdio.h>

/* Suite de Fibonacci : F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).
   Deux appels récursifs par appel : le nombre total d'appels croît
   exponentiellement avec n. */
int fibonacci(int n)
{
    if (n < 2)                                     /* deux cas de base : 0 et 1 */
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

/* Nombre d'appels à fibonacci déclenchés par fibonacci(n), l'appel lui-même compris. */
int nb_appels(int n)
{
    if (n < 2)
        return 1;
    return 1 + nb_appels(n - 1) + nb_appels(n - 2);
}

int main(void)
{
    printf("%d\n", fibonacci(0));
    printf("%d\n", fibonacci(5));
    printf("%d\n", fibonacci(20));
    printf("%d\n", nb_appels(5));
    printf("%d\n", nb_appels(20));
    return 0;
}
