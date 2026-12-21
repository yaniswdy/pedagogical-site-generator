#include <stdio.h>
#include "abr.h"

int somme(Noeud *a)
{
    if (a == NULL) {
        return 0;               /* arbre vide : somme nulle */
    }
    return a->cle + somme(a->gauche) + somme(a->droit);
}

/* Programme de test de la correction. */
int main(void)
{
    Noeud *racine = NULL;
    printf("%d\n", somme(racine));
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    inserer(&racine, 4);
    inserer(&racine, 7);
    inserer(&racine, 13);
    printf("%d\n", somme(racine));
    detruire(&racine);
    return 0;
}
