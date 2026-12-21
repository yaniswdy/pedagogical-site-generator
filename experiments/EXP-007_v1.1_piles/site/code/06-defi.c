#include <stdio.h>
#include "pile.h"

/* Range les éléments de p dans l'ordre croissant du fond vers le sommet :
   le plus grand se retrouve au sommet. */
void trier(Pile *p)
{
    Pile aux;   /* invariant : aux est rangée du plus grand (fond) au plus petit (sommet) */
    initialiser(&aux);
    while (!est_vide(p)) {
        int x = depiler(p);
        /* on rend à p les éléments de aux plus petits que x... */
        while (!est_vide(&aux) && sommet(&aux) < x) {
            empiler(p, depiler(&aux));
        }
        empiler(&aux, x);             /* ...pour poser x à sa place dans aux */
    }
    while (!est_vide(&aux)) {         /* le plus petit sort en premier : il va au fond de p */
        empiler(p, depiler(&aux));
    }
}

/* Vide p en affichant ses éléments, du sommet vers le fond. */
void vider_afficher(Pile *p)
{
    while (!est_vide(p)) {
        printf("%d\n", depiler(p));
    }
    printf("--\n");
}

/* Programme de test : les cinq essais du défi, dans l'ordre. */
int main(void)
{
    Pile p;

    initialiser(&p);                  /* essai « désordre » */
    empiler(&p, 5);
    empiler(&p, 1);
    empiler(&p, 4);
    empiler(&p, 2);
    empiler(&p, 3);
    trier(&p);
    vider_afficher(&p);

    initialiser(&p);                  /* essai « doublons » */
    empiler(&p, 3);
    empiler(&p, 1);
    empiler(&p, 3);
    empiler(&p, 2);
    trier(&p);
    vider_afficher(&p);

    initialiser(&p);                  /* essai « ordre inverse, pile pleine » */
    for (int i = 6; i >= 1; i--) {
        empiler(&p, i);
    }
    trier(&p);
    vider_afficher(&p);

    initialiser(&p);                  /* essai « un élément » */
    empiler(&p, 7);
    trier(&p);
    vider_afficher(&p);

    initialiser(&p);                  /* essai « pile vide » */
    trier(&p);
    vider_afficher(&p);
    return 0;
}
