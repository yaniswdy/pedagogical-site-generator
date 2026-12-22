#include <stdbool.h>
#include <stdio.h>
#include "abr.h"

bool appartient(Noeud *a, int cle)
{
    if (a == NULL) {
        return false;                       /* arbre vide : rien à trouver */
    }
    if (cle == a->cle) {
        return true;
    }
    if (cle < a->cle) {
        return appartient(a->gauche, cle);  /* seul le côté gauche peut la contenir */
    }
    return appartient(a->droit, cle);
}

int main(void)
{
    Noeud *racine = NULL;
    printf("%d\n", appartient(racine, 8));  /* arbre vide */
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    printf("%d\n", appartient(racine, 4));  /* présente, à gauche */
    printf("%d\n", appartient(racine, 13)); /* présente, à droite */
    printf("%d\n", appartient(racine, 5));  /* absente */
    liberer_arbre(&racine);
    return 0;
}
