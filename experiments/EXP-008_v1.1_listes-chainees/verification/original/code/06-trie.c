#include <stdlib.h>
#include "liste.h"

/* Insère v dans une liste triée par ordre croissant ; renvoie la tête. */
Cellule *inserer_trie(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;
    }
    c->valeur = v;
    /* Cas 1 : liste vide, ou v plus petit que la tête : insertion en tête. */
    if (liste == NULL || v <= liste->valeur) {
        c->suivant = liste;
        return c;
    }
    /* Cas 2 : chercher la dernière cellule dont la valeur est < v. */
    Cellule *prec = liste;
    while (prec->suivant != NULL && prec->suivant->valeur < v) {
        prec = prec->suivant;
    }
    c->suivant = prec->suivant;
    prec->suivant = c;
    return liste;
}

int main(void)
{
    Cellule *liste = NULL;
    liste = inserer_trie(liste, 5);   /* liste vide */
    liste = inserer_trie(liste, 2);   /* nouvelle tête */
    liste = inserer_trie(liste, 9);   /* en queue */
    liste = inserer_trie(liste, 7);   /* au milieu */
    liste = inserer_trie(liste, 5);   /* doublon */
    afficher(liste);
    liberer(&liste);
    return 0;
}
