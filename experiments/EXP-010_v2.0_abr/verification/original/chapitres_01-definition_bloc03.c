#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

int main(void)
{
    /* Trois nœuds alloués un par un. Un vrai programme vérifierait que
       malloc n'a pas renvoyé NULL : c'est ce que fait inserer dans abr.c. */
    Noeud *racine = malloc(sizeof(Noeud));
    Noeud *g = malloc(sizeof(Noeud));
    Noeud *d = malloc(sizeof(Noeud));

    racine->cle = 8;
    g->cle = 3;
    d->cle = 10;
    g->gauche = NULL;          /* 3 et 10 sont des feuilles */
    g->droit = NULL;
    d->gauche = NULL;
    d->droit = NULL;
    racine->gauche = g;        /* 3 < 8 : à gauche */
    racine->droit = d;         /* 10 > 8 : à droite */

    printf("racine : %d\n", racine->cle);
    printf("gauche : %d\n", racine->gauche->cle);
    printf("droit : %d\n", racine->droit->cle);

    /* Chaque malloc a son free. */
    free(g);
    free(d);
    free(racine);
    return 0;
}
