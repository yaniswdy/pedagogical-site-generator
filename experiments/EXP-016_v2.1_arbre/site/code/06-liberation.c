#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

/* Même algorithme que liberer_arbre, avec un affichage
   pour voir dans quel ordre les nœuds sont rendus. */
void liberer_en_affichant(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    liberer_en_affichant(a->gauche);    /* les enfants d'abord : */
    liberer_en_affichant(a->droite);    /* a->gauche et a->droite sont encore lisibles */
    printf("%d ", a->valeur);           /* dernière lecture de a... */
    free(a);                            /* ...avant de le rendre */
}

int main(void)
{
    Noeud *racine = NULL;
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);

    liberer_en_affichant(racine);
    printf("\n");
    racine = NULL;                      /* racine désignait une zone rendue */
    return 0;
}
