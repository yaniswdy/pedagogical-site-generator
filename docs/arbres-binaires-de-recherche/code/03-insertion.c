#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *racine = NULL;
    /* Clés insérées dans l'ordre croissant : chaque nouvelle clé
       part à droite de la précédente. Essayez l'ordre 3, 1, 4, 2, 5. */
    inserer(&racine, 1);
    inserer(&racine, 2);
    inserer(&racine, 3);
    inserer(&racine, 4);
    inserer(&racine, 5);
    afficher_infixe(racine);
    printf("%d\n", hauteur(racine));
    printf("%d\n", inserer(&racine, 3));   /* doublon : refusé, affiche 0 */
    liberer_arbre(&racine);
    return 0;
}
