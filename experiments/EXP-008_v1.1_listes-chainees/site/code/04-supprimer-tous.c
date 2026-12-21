#include <stdlib.h>
#include "liste.h"

Cellule *supprimer_tous(Cellule *liste, int v)
{
    /* 1. Tant que la tête contient v, on la retire : la tête change. */
    while (liste != NULL && liste->valeur == v) {
        Cellule *ancienne = liste;
        liste = liste->suivant;
        free(ancienne);
    }
    if (liste == NULL) {
        return NULL;
    }
    /* 2. La tête est gardée : on examine toujours la cellule qui SUIT prec. */
    Cellule *prec = liste;
    while (prec->suivant != NULL) {
        if (prec->suivant->valeur == v) {
            Cellule *cible = prec->suivant;
            prec->suivant = cible->suivant;   /* contourner, puis libérer */
            free(cible);
        } else {
            prec = prec->suivant;   /* n'avancer que si rien n'a été retiré */
        }
    }
    return liste;
}

int main(void)
{
    Cellule *a = NULL;
    inserer_tete(&a, 2);
    inserer_tete(&a, 1);
    a = supprimer_tous(a, 9);
    afficher(a);
    liberer(&a);

    Cellule *b = NULL;
    inserer_tete(&b, 4);
    inserer_tete(&b, 3);
    inserer_tete(&b, 1);
    inserer_tete(&b, 3);
    inserer_tete(&b, 3);
    b = supprimer_tous(b, 3);
    afficher(b);
    liberer(&b);

    Cellule *c = NULL;
    inserer_tete(&c, 2);
    inserer_tete(&c, 2);
    c = supprimer_tous(c, 2);
    afficher(c);
    liberer(&c);

    Cellule *d = NULL;
    d = supprimer_tous(d, 5);
    afficher(d);
    return 0;
}
