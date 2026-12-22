#include <stdio.h>
#include "abr.h"

int compter_feuilles(Noeud *a)
{
    if (a == NULL) {
        return 0;                           /* pas de noeud, pas de feuille */
    }
    if (a->gauche == NULL && a->droit == NULL) {
        return 1;                           /* a est une feuille */
    }
    return compter_feuilles(a->gauche) + compter_feuilles(a->droit);
}

int main(void)
{
    Noeud *racine = NULL;
    printf("%d\n", compter_feuilles(racine));   /* vide : 0 */
    inserer(&racine, 5);
    printf("%d\n", compter_feuilles(racine));   /* un noeud : 1 */
    liberer_arbre(&racine);
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    printf("%d\n", compter_feuilles(racine));   /* 1, 4, 7, 13 : 4 */
    liberer_arbre(&racine);
    inserer(&racine, 3);
    inserer(&racine, 2);
    inserer(&racine, 1);
    printf("%d\n", compter_feuilles(racine));   /* chaîne à gauche : 1 */
    liberer_arbre(&racine);
    inserer(&racine, 5);
    inserer(&racine, 8);
    inserer(&racine, 7);
    inserer(&racine, 9);
    printf("%d\n", compter_feuilles(racine));   /* racine à un seul fils : 2 */
    liberer_arbre(&racine);
    return 0;
}
