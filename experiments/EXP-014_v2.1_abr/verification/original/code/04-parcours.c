#include <stdio.h>
#include "abr.h"

/* Parcours préfixe : le noeud, puis son sous-arbre gauche, puis le droit.
   Déplacez le printf pour obtenir l'ordre infixe ou postfixe. */
void afficher_prefixe(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    printf("%d\n", a->cle);
    afficher_prefixe(a->gauche);
    afficher_prefixe(a->droit);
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
    afficher_prefixe(racine);
    printf("%d\n", taille(racine));
    printf("%d\n", hauteur(racine));
    liberer_arbre(&racine);
    return 0;
}
