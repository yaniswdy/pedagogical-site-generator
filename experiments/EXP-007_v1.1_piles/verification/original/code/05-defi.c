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

/* Programme de test : les trois essais du défi, dans l'ordre. */
int main(void)
{
    Pile p;
    int f;

    initialiser(&p);                  /* essai « trois éléments » */
    empiler(&p, 4);
    empiler(&p, 8);
    empiler(&p, 15);
    f = fond(&p);                     /* appel séparé : fond modifie p pendant son travail */
    printf("%d %d %d\n", f, p.taille, sommet(&p));

    initialiser(&p);                  /* essai « un élément » */
    empiler(&p, 7);
    f = fond(&p);
    printf("%d %d %d\n", f, p.taille, sommet(&p));

    initialiser(&p);                  /* essai « pile pleine » */
    for (int i = 1; i <= 6; i++) {
        empiler(&p, i);
    }
    f = fond(&p);
    printf("%d %d %d\n", f, p.taille, sommet(&p));
    return 0;
}
