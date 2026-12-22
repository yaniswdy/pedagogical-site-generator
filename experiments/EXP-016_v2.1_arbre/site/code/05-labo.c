#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

int main(void)
{
    Noeud *racine = NULL;
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    liberer_arbre(racine);
    return 0;
}
