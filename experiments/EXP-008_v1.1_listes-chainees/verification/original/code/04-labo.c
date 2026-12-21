#include "liste.h"

int main(void)
{
    Cellule *liste = NULL;
    inserer_tete(&liste, 5);
    inserer_tete(&liste, 8);
    inserer_tete(&liste, 5);
    inserer_tete(&liste, 3);
    return 0;
}
