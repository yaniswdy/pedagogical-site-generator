#include <stdio.h>

int factorielle(int n)
{
    if (n <= 1) {
        return 1;                       /* cas d'arrêt : aucun nouvel appel */
    }
    return n * factorielle(n - 1);      /* ce cadre attend le résultat du suivant */
}

int main(void)
{
    printf("%d\n", factorielle(4));
    return 0;
}
