#include <stdio.h>
#include "abr.h"

/* Teste hauteur (code dans abr.c) sur trois cas. */
int main(void)
{
    Noeud *racine = NULL;
    printf("%d\n", hauteur(racine));    /* vide : -1 */
    inserer(&racine, 5);
    printf("%d\n", hauteur(racine));    /* un noeud : 0 */
    liberer_arbre(&racine);
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    printf("%d\n", hauteur(racine));    /* chemin 8-3-6-4 : 3 arêtes */
    liberer_arbre(&racine);
    return 0;
}
