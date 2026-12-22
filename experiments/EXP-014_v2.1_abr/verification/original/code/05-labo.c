#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *racine = NULL;
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    liberer_arbre(&racine);
    return 0;
}
