#include <stdio.h>
#include "pile.h"

void copier(Pile *src, Pile *dst)
{
    Pile aux;
    initialiser(&aux);
    while (!est_vide(src)) {          /* 1. src vers aux : l'ordre s'inverse */
        empiler(&aux, depiler(src));
    }
    while (!est_vide(&aux)) {         /* 2. aux vers src ET dst : l'ordre est rétabli */
        int v = depiler(&aux);
        empiler(src, v);
        empiler(dst, v);
    }
}

void afficher_deux(Pile *a, Pile *b)
{
    printf("tailles %d %d\n", taille(a), taille(b));
    while (!est_vide(a)) {
        printf("a %d\n", depiler(a));
    }
    while (!est_vide(b)) {
        printf("b %d\n", depiler(b));
    }
}

int main(void)
{
    Pile a;
    Pile b;
    initialiser(&a);
    initialiser(&b);
    empiler(&a, 1);
    empiler(&a, 2);
    empiler(&a, 3);
    copier(&a, &b);
    afficher_deux(&a, &b);

    Pile c;
    Pile d;
    initialiser(&c);
    initialiser(&d);
    copier(&c, &d);
    afficher_deux(&c, &d);

    Pile e;
    Pile f;
    initialiser(&e);
    initialiser(&f);
    empiler(&e, 5);
    copier(&e, &f);
    afficher_deux(&e, &f);
    return 0;
}
