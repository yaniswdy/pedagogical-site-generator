/* AJOUT ÉVALUATEUR : cas limites de pile.c (inclut le module sans le modifier). */
#include <stdio.h>
#include "pile.h"
int main(void)
{
    Pile p; int i, ok;
    pile_initialiser(&p);
    printf("vide : est_vide %d taille %d pleine %d\n", pile_est_vide(&p), pile_taille(&p), pile_est_pleine(&p));
    for (i = 1; i <= 6; i++) pile_empiler(&p, i);
    ok = pile_empiler(&p, 99);
    printf("pleine : empiler 99 -> %d ; taille %d ; sommet %d ; pleine %d\n", ok, pile_taille(&p), pile_sommet(&p), pile_est_pleine(&p));
    printf("depile tout :");
    while (!pile_est_vide(&p)) printf(" %d", pile_depiler(&p));
    printf(" ; taille %d\n", pile_taille(&p));
    pile_empiler(&p, 0);
    printf("valeur 0 empilee : sommet %d, est_vide %d\n", pile_sommet(&p), pile_est_vide(&p));
    return 0;
}
