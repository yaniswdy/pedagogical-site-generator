#include <stdio.h>
#include "pile.h"

void trier(Pile *p)
{
    Pile aux;              /* invariant : de son fond à son sommet, aux est décroissante */
    initialiser(&aux);
    while (!est_vide(p)) {
        int x = depiler(p);
        /* rendre à p les éléments de aux plus petits que x */
        while (!est_vide(&aux) && sommet(&aux) < x) {
            empiler(p, depiler(&aux));
        }
        empiler(&aux, x);  /* x se pose sur un élément plus grand ou égal */
    }
    /* le plus petit est au sommet de aux : il revient le premier, donc au fond de p */
    while (!est_vide(&aux)) {
        empiler(p, depiler(&aux));
    }
}

void afficher(Pile *p)
{
    printf("taille %d\n", taille(p));
    while (!est_vide(p)) {
        printf("%d\n", depiler(p));
    }
}

int main(void)
{
    Pile a;
    initialiser(&a);
    empiler(&a, 3);
    empiler(&a, 1);
    empiler(&a, 2);
    trier(&a);
    afficher(&a);

    Pile b;
    initialiser(&b);
    trier(&b);
    afficher(&b);

    Pile c;
    initialiser(&c);
    empiler(&c, 5);
    empiler(&c, 1);
    empiler(&c, 9);
    empiler(&c, 5);
    trier(&c);
    afficher(&c);

    Pile d;
    initialiser(&d);
    for (int i = 1; i <= 6; i++) {
        empiler(&d, i);
    }
    trier(&d);
    afficher(&d);

    Pile e;
    initialiser(&e);
    for (int i = 6; i >= 1; i--) {
        empiler(&e, i);
    }
    trier(&e);
    afficher(&e);
    return 0;
}
