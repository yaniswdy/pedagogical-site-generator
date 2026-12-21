/* AJOUT ÉVALUATEUR : cas limites de la bibliothèque pile.c du site (code original non modifié). */
#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    printf("vide=%d\n", est_vide(&p));
    int i;
    for (i = 1; i <= CAPACITE; i++) empiler(&p, i * 10);
    int refus = !empiler(&p, 99);
    printf("pleine=%d refus=%d sommet=%d\n", est_pleine(&p), refus, sommet(&p));
    while (!est_vide(&p)) printf("%d ", depiler(&p));
    printf("| vide=%d\n", est_vide(&p));
    empiler(&p, 7);
    printf("sommet=%d ", sommet(&p));
    int d = depiler(&p);
    printf("depile=%d vide=%d\n", d, est_vide(&p));
    Cellule *l = NULL;
    printf("liste vide=%d\n", est_vide_c(l));
    for (i = 1; i <= 3; i++) empiler_c(&l, i);
    printf("sommet=%d ", sommet_c(l));
    d = depiler_c(&l);
    printf("depile=%d ", d);
    vider_c(&l);
    printf("| apres vider NULL=%d\n", l == NULL);
    vider_c(&l);
    printf("vider sur pile vide : ok\n");
    return 0;
}
