#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *racine = NULL;
    inserer(&racine, 4);
    inserer(&racine, 2);
    inserer(&racine, 6);
    inserer(&racine, 1);
    inserer(&racine, 3);
    inserer(&racine, 5);
    inserer(&racine, 7);
    printf("taille : %d\n", taille(racine));
    printf("hauteur : %d\n", hauteur(racine));
    detruire(&racine);
    return 0;
}
