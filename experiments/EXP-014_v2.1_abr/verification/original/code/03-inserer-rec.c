#include <stdio.h>
#include "abr.h"

Noeud *inserer_rec(Noeud *a, int cle)
{
    if (a == NULL) {
        return nouveau_noeud(cle);      /* la nouvelle feuille devient ce sous-arbre */
    }
    if (cle < a->cle) {
        a->gauche = inserer_rec(a->gauche, cle);  /* on raccroche le résultat */
    } else if (cle > a->cle) {
        a->droit = inserer_rec(a->droit, cle);
    }
    return a;                           /* racine inchangée (doublon compris) */
}

int main(void)
{
    Noeud *racine = NULL;
    racine = inserer_rec(racine, 8);
    racine = inserer_rec(racine, 3);
    racine = inserer_rec(racine, 10);
    racine = inserer_rec(racine, 6);
    afficher_infixe(racine);
    printf("%d\n", hauteur(racine));
    liberer_arbre(&racine);

    racine = inserer_rec(racine, 5);
    racine = inserer_rec(racine, 5);    /* doublon : ignoré */
    printf("%d\n", taille(racine));
    liberer_arbre(&racine);
    return 0;
}
