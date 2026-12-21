#include <stdlib.h>
#include "liste.h"

Cellule *ajouter_queue(Cellule *liste, int v)
{
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        return liste;
    }
    c->valeur = v;
    c->suivant = NULL;
    if (liste == NULL) {
        return c;               /* liste vide : c devient la tête */
    }
    Cellule *p = liste;
    while (p->suivant != NULL) {
        p = p->suivant;         /* s'arrêter SUR la dernière cellule */
    }
    p->suivant = c;
    return liste;               /* la tête n'a pas changé */
}

int main(void)
{
    Cellule *a = NULL;
    a = ajouter_queue(a, 7);
    afficher(a);
    liberer(&a);

    Cellule *b = NULL;
    inserer_tete(&b, 2);
    inserer_tete(&b, 1);
    b = ajouter_queue(b, 7);
    afficher(b);
    liberer(&b);

    Cellule *c = NULL;
    c = ajouter_queue(c, 1);
    c = ajouter_queue(c, 2);
    c = ajouter_queue(c, 3);
    afficher(c);
    liberer(&c);
    return 0;
}
