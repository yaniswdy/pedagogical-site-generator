#include <stdio.h>

/* Affiche n, n-1, ..., 1 : l'affichage a lieu AVANT l'appel, à la descente. */
void descendre(int n)
{
    if (n == 0)
        return;
    printf("%d ", n);
    descendre(n - 1);
}

/* Affiche 1, 2, ..., n : l'affichage a lieu APRÈS l'appel, à la remontée. */
void monter(int n)
{
    if (n == 0)
        return;
    monter(n - 1);
    printf("%d ", n);
}

int main(void)
{
    descendre(3);
    printf("\n");
    monter(3);
    printf("\n");
    monter(0);          /* cas limite : n'affiche rien */
    printf("fin\n");
    return 0;
}
