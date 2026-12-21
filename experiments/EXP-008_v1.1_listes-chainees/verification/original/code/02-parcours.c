#include <stdio.h>
#include "liste.h"

/* Compte les cellules en suivant les liens jusqu'à NULL. */
int compter(Cellule *liste)
{
    int n = 0;
    Cellule *p = liste;         /* un curseur : la tête, elle, ne bouge pas */
    while (p != NULL) {
        n++;
        p = p->suivant;         /* passer à la cellule suivante */
    }
    return n;
}

/* Version récursive : une liste est soit vide, soit une tête suivie d'une liste. */
int compter_rec(Cellule *liste)
{
    if (liste == NULL) {
        return 0;               /* cas d'arrêt : la liste vide */
    }
    return 1 + compter_rec(liste->suivant);
}

int main(void)
{
    Cellule *liste = NULL;      /* la liste vide */
    printf("%d\n", compter(liste));
    inserer_tete(&liste, 8);
    inserer_tete(&liste, 5);
    inserer_tete(&liste, 3);
    afficher(liste);
    printf("%d %d\n", compter(liste), compter_rec(liste));
    liberer(&liste);
    return 0;
}
