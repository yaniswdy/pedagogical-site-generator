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
    supprimer(&racine, 3);              /* cas 3 : deux fils, successeur 4 */
    afficher_infixe(racine);
    printf("%d\n", racine->gauche->cle);
    supprimer(&racine, 1);              /* cas 1 : une feuille */
    afficher_infixe(racine);
    supprimer(&racine, 14);             /* cas 2 : un seul fils (13) */
    afficher_infixe(racine);
    printf("%d\n", supprimer(&racine, 3));  /* déjà retirée : 0 */
    liberer_arbre(&racine);
    return 0;
}
