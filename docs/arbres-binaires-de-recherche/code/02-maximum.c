#include <stdio.h>
#include "abr.h"

int maximum(Noeud *racine)
{
    /* Précondition : racine != NULL. */
    Noeud *courant = racine;
    while (courant->droit != NULL) {
        courant = courant->droit;
    }
    return courant->cle;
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
    printf("%d\n", maximum(racine));     /* arbre exemple */
    liberer_arbre(&racine);

    inserer(&racine, 5);
    printf("%d\n", maximum(racine));     /* un seul noeud : la racine */
    liberer_arbre(&racine);

    inserer(&racine, 3);
    inserer(&racine, 2);
    inserer(&racine, 1);
    printf("%d\n", maximum(racine));     /* pas de fils droit : la racine */
    liberer_arbre(&racine);
    return 0;
}
