#include <stdio.h>
#include "pile.h"

/* Affiche les éléments du sommet vers le fond, sans modifier la pile. */
void afficher_pile(const Pile *p)
{
    printf("[sommet]");
    for (int i = p->taille - 1; i >= 0; i--) {
        printf(" %d", p->donnees[i]);
    }
    printf(" [fond]\n");
}

int main(void)
{
    Pile p;
    initialiser(&p);
    afficher_pile(&p);          /* cas limite : pile vide, la boucle ne fait aucun tour */
    empiler(&p, 1);
    empiler(&p, 2);
    empiler(&p, 3);
    afficher_pile(&p);
    return 0;
}
