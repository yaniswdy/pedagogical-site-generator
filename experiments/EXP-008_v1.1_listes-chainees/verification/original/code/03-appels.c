#include "liste.h"

int main(void)
{
    Cellule *liste = NULL;
    inserer_tete(&liste, 6);
    inserer_tete(&liste, 4);
    inserer_tete(&liste, 2);
    inserer_queue(&liste, 9);
    afficher(liste);
    liberer(&liste);
    return 0;
}
