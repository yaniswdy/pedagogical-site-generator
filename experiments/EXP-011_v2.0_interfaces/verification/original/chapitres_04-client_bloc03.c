#include <stdio.h>
#include "pile.h"

/* Déplace les éléments de source vers destination, un par un.
   L'ordre s'inverse : le sommet de source arrive le premier.
   S'arrête quand source est vide ou destination pleine.
   Renvoie le nombre d'éléments déplacés. */
int transferer(Pile *source, Pile *destination)
{
    int n = 0;
    while (!pile_est_vide(source) && !pile_est_pleine(destination)) {
        pile_empiler(destination, pile_depiler(source));
        n++;
    }
    return n;
}

int main(void)
{
    Pile a;
    Pile b;
    pile_initialiser(&a);
    pile_initialiser(&b);
    pile_empiler(&a, 1);
    pile_empiler(&a, 2);
    pile_empiler(&a, 3);

    printf("deplaces : %d\n", transferer(&a, &b));
    printf("sommet de b : %d\n", pile_sommet(&b));
    printf("taille de a : %d\n", pile_taille(&a));
    return 0;
}
