/* AJOUT ÉVALUATEUR : cas limites de la bibliothèque pile.c du site (code original non modifié). */
#include <stdio.h>
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    printf("vide=%d taille=%d\n", est_vide(&p), taille(&p));
    int i;
    for (i = 1; i <= CAPACITE; i++) empiler(&p, i * 10);
    int refus = !empiler(&p, 99);
    printf("pleine=%d refus=%d taille=%d sommet=%d\n", est_pleine(&p), refus, taille(&p), sommet(&p));
    while (!est_vide(&p)) printf("%d ", depiler(&p));
    printf("| vide=%d\n", est_vide(&p));
    empiler(&p, 7);
    printf("un=%d sommet=%d ", taille(&p), sommet(&p));
    int d = depiler(&p);
    printf("depile=%d vide=%d\n", d, est_vide(&p));
    Cellule *l = NULL;
    printf("liste vide=%d\n", est_vide_liste(l));
    for (i = 1; i <= 3; i++) empiler_liste(&l, i);
    printf("sommet=%d ", sommet_liste(l)); /* un seul effet de bord par instruction */
    while (!est_vide_liste(l)) printf("%d ", depiler_liste(&l));
    printf("| NULL=%d\n", l == NULL);
    return 0;
}
