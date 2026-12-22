#include <stdlib.h>
#include "arbre.h"

int main(void)
{
    Noeud *racine = NULL;
    Noeud *n = NULL;
    racine = nouveau_noeud(5);
    n = nouveau_noeud(2);
    racine->gauche = n;
    n = nouveau_noeud(9);
    racine->droite = n;
    n = nouveau_noeud(7);
    racine->droite->gauche = n;
    liberer_arbre(racine);
    return 0;
}
