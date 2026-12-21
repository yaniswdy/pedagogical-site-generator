#include <stdio.h>

/* ERREUR VOLONTAIRE : la valeur 0 n'est jamais atteinte si n est négatif.
   compte(-1) appelle compte(-2), puis compte(-3)... sans fin : la pile
   d'appels déborde et le programme s'arrête brutalement. */
void compte(int n)
{
    if (n == 0)
        return;
    printf("%d\n", n);
    compte(n - 1);
}

int main(void)
{
    compte(2);          /* correct : 2 puis 1 */
    /* compte(-1);         débordement de pile : ne pas décommenter */
    return 0;
}
