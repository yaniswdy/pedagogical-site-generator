#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *racine = NULL;
    /* 1000 clés dans l'ordre croissant : l'arbre devient une chaîne. */
    for (int i = 1; i <= 1000; i++) {
        if (!inserer(&racine, i)) {
            printf("insertion impossible\n");
            liberer_arbre(&racine);
            return 1;
        }
    }
    printf("%d\n", taille(racine));
    printf("%d\n", hauteur(racine));
    liberer_arbre(&racine);

    /* Les mêmes clés, insérées « par milieux » : 512, 256, 768, ...
       On insère d'abord les multiples de 512, puis de 256, etc. */
    for (int pas = 512; pas >= 1; pas = pas / 2) {
        for (int i = pas; i <= 1000; i = i + 2 * pas) {
            inserer(&racine, i);
        }
    }
    printf("%d\n", taille(racine));
    printf("%d\n", hauteur(racine));
    liberer_arbre(&racine);
    return 0;
}
