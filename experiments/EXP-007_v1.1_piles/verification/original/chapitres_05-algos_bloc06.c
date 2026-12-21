#include <stdio.h>
#include "pile.h"

/* Précondition : p non vide. Renvoie l'élément du fond ; p est inchangée. */
int fond(Pile *p)
{
    Pile aux;
    initialiser(&aux);
    while (!est_vide(p)) {            /* on renverse p dans aux */
        empiler(&aux, depiler(p));
    }
    int resultat = sommet(&aux);      /* l'ancien fond est maintenant au sommet de aux */
    while (!est_vide(&aux)) {         /* on remet tout en place, dans l'ordre d'origine */
        empiler(p, depiler(&aux));
    }
    return resultat;
}