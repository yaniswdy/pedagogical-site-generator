#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

/* Variante sans double pointeur : la fonction renvoie la nouvelle tête. */
Cellule *ajouter_tete(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;           /* échec : la liste reste inchangée */
    }
    c->valeur = v;
    c->suivant = liste;         /* 1. accrocher l'ancienne tête derrière c */
    return c;                   /* 2. c est la nouvelle tête */
}

int main(void)
{
    Cellule *liste = NULL;
    liste = ajouter_tete(liste, 8);   /* oublier « liste = » perdrait la cellule */
    liste = ajouter_tete(liste, 5);
    liste = ajouter_tete(liste, 3);
    afficher(liste);
    liberer(&liste);
    return 0;
}
