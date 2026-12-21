#include <stdio.h>

/* Somme 1 + 2 + ... + n, récursive terminale. Appel initial : somme_acc(n, 0). */
int somme_acc(int n, int acc)
{
    if (n == 0)
        return acc;
    return somme_acc(n - 1, acc + n);
}

/* Traduction mécanique : tant que le cas de base n'est pas atteint,
   on remplace (n, acc) par (n - 1, acc + n), dans cet ordre. */
int somme_iter(int n)
{
    int acc = 0;
    while (n != 0) {
        acc = acc + n;      /* utilise l'ancienne valeur de n */
        n = n - 1;
    }
    return acc;
}

int main(void)
{
    printf("%d\n", somme_acc(10, 0));
    printf("%d\n", somme_iter(10));
    printf("%d\n", somme_iter(0));
    return 0;
}
