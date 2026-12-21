#include <stdio.h>
#include "abr.h"

/* Compte les nœuds visités en cherchant cle depuis la racine.
   Chaque tour de boucle descend d'un niveau : au plus hauteur + 1 tours. */
int nb_visites(Noeud *a, int cle)
{
    int n = 0;
    while (a != NULL) {
        n++;
        if (cle == a->cle) {
            return n;
        }
        if (cle < a->cle) {
            a = a->gauche;
        } else {
            a = a->droit;
        }
    }
    return n;
}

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
    printf("8 : %d\n", nb_visites(racine, 8));
    printf("7 : %d\n", nb_visites(racine, 7));
    printf("13 : %d\n", nb_visites(racine, 13));
    printf("2 : %d\n", nb_visites(racine, 2));
    detruire(&racine);
    return 0;
}
