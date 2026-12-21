#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

/* Nombre de maillons de l dont la valeur vaut x. */
int compter(Maillon *l, int x)
{
    if (l == NULL)
        return 0;
    if (l->valeur == x)
        return 1 + compter(l->suivant, x);
    return compter(l->suivant, x);
}

void liberer(Maillon *l)
{
    if (l == NULL)
        return;
    liberer(l->suivant);
    free(l);
}

int main(void)
{
    Maillon *l = NULL;
    printf("%d\n", compter(l, 5));   /* liste vide : 0 */
    l = ajouter_tete(l, 5);
    l = ajouter_tete(l, 1);
    l = ajouter_tete(l, 5);          /* l : 5 -> 1 -> 5 */
    printf("%d\n", compter(l, 5));
    printf("%d\n", compter(l, 1));
    printf("%d\n", compter(l, 9));
    liberer(l);
    return 0;
}
