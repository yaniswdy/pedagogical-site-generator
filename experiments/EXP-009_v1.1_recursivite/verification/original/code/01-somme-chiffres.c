#include <stdio.h>

/* Somme des chiffres décimaux de n, pour n >= 0. */
int somme_chiffres(int n)
{
    if (n < 10)                               /* un seul chiffre : c'est la somme */
        return n;
    return n % 10 + somme_chiffres(n / 10);   /* dernier chiffre + somme des autres */
}

int main(void)
{
    printf("%d\n", somme_chiffres(0));
    printf("%d\n", somme_chiffres(7));
    printf("%d\n", somme_chiffres(1234));
    printf("%d\n", somme_chiffres(9999));
    return 0;
}
