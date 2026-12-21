#include <stdio.h>
#include <stdlib.h>
#include "abr.h"

Noeud *ajouter(Noeud *a, int cle)
{
    if (a == NULL) {
        Noeud *n = malloc(sizeof(Noeud));
        if (n == NULL) {
            return NULL;        /* a valait NULL : l'arbre (vide) est inchangé */
        }
        n->cle = cle;
        n->gauche = NULL;
        n->droit = NULL;
        return n;
    }
    if (cle < a->cle) {
        a->gauche = ajouter(a->gauche, cle);
    }
    if (cle > a->cle) {
        a->droit = ajouter(a->droit, cle);
    }
    return a;
}