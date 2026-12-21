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