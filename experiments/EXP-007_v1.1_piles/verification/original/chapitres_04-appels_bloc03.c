#include <stdio.h>
#include "pile.h"

/* Affiche la pile du fond vers le sommet et la laisse inchangée. */
void afficher_fond_d_abord(Pile *p)
{
    if (est_vide(p)) {
        return;
    }
    printf("%d\n", sommet(p));   /* n'affiche que le sommet : à compléter */
}
