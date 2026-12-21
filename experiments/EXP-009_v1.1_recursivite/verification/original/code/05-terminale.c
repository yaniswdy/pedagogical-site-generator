#include <stdio.h>

/* Version récursive terminale : acc contient le produit déjà calculé.
   Appel initial : factorielle_acc(n, 1). */
int factorielle_acc(int n, int acc)
{
    if (n == 0)
        return acc;                          /* tout est déjà dans acc */
    return factorielle_acc(n - 1, n * acc);  /* appel terminal : plus rien à faire après */
}

/* Même calcul, écrit avec une boucle : les paramètres deviennent des variables. */
int factorielle_iter(int n)
{
    int acc = 1;
    while (n > 0) {
        acc = n * acc;
        n = n - 1;
    }
    return acc;
}

int main(void)
{
    printf("%d\n", factorielle_acc(5, 1));
    printf("%d\n", factorielle_iter(5));
    printf("%d\n", factorielle_acc(0, 1));
    return 0;
}
