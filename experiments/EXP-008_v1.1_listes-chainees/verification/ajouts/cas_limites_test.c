/* AJOUT ÉVALUATEUR : cas limites de la bibliothèque liste.c du site (code original non modifié). */
#include <stdio.h>
#include "liste.h"

int main(void)
{
    Cellule *l = NULL;
    int st = supprimer_tete(&l);
    int sv = supprimer(&l, 1);
    printf("vide : longueur=%d rechercher=%d supprimer_tete=%d supprimer=%d\n", longueur(l), rechercher(l, 1) == NULL, st, sv);
    afficher(l);
    liberer(&l);
    printf("liberer(vide) : NULL=%d\n", l == NULL);
    inserer_queue(&l, 2);
    printf("un element : ");
    afficher(l);
    int s0 = supprimer(&l, 2);
    printf("supprimer(2)=%d NULL=%d\n", s0, l == NULL);
    inserer_tete(&l, 1);
    inserer_queue(&l, 2);
    inserer_queue(&l, 3);
    inserer_tete(&l, 0);
    afficher(l);
    int s1 = supprimer(&l, 3);
    int s2 = supprimer(&l, 0);
    int s3 = supprimer(&l, 9);
    printf("supprimer queue=%d tete=%d absent=%d longueur=%d\n", s1, s2, s3, longueur(l));
    afficher(l);
    liberer(&l);
    printf("apres liberer NULL=%d\n", l == NULL);
    return 0;
}
