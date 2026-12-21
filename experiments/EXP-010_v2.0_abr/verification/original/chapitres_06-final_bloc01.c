#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *peigne = NULL;
    Noeud *equilibre = NULL;
    int i;

    /* Les clés 1 à 7 dans l'ordre croissant : chaque nouvelle clé va à droite. */
    for (i = 1; i <= 7; i++) {
        inserer(&peigne, i);
    }

    /* Les mêmes clés, médiane d'abord : l'arbre reste équilibré. */
    inserer(&equilibre, 4);
    inserer(&equilibre, 2);
    inserer(&equilibre, 6);
    inserer(&equilibre, 1);
    inserer(&equilibre, 3);
    inserer(&equilibre, 5);
    inserer(&equilibre, 7);

    printf("peigne : hauteur %d\n", hauteur(peigne));
    printf("equilibre : hauteur %d\n", hauteur(equilibre));
    detruire(&peigne);
    detruire(&equilibre);
    return 0;
}
