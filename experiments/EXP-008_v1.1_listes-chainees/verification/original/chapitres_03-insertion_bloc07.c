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