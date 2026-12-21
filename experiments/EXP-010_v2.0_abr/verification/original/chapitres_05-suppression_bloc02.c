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

    printf("%d\n", supprimer(&racine, 3));    /* deux enfants : 4 le remplace */
    afficher_infixe(racine);
    printf("\n");
    printf("%d\n", supprimer(&racine, 1));    /* feuille */
    afficher_infixe(racine);
    printf("\n");
    printf("%d\n", supprimer(&racine, 14));   /* un seul enfant : 13 */
    afficher_infixe(racine);
    printf("\n");
    printf("%d\n", supprimer(&racine, 42));   /* absente : rien ne change */
    afficher_infixe(racine);
    printf("\n");
    detruire(&racine);
    return 0;
}
