#include <stdio.h>
#include "pile.h"

/* NE PAS FAIRE : aucune vérification de capacité. */
void empiler_sans_test(Pile *p, int v)
{
    p->donnees[p->nb] = v;    /* si nb == CAPACITE : écriture hors du tableau */
    p->nb++;
}

/* NE PAS FAIRE : aucune vérification de pile vide. */
int depiler_sans_test(Pile *p)
{
    p->nb--;                  /* si nb valait 0, il vaut maintenant -1 */
    return p->donnees[p->nb]; /* lecture de donnees[-1] : comportement indéfini */
}

/* Bonne pratique : tester avant d'agir, et dire quoi faire si c'est impossible. */
int depiler_ou(Pile *p, int defaut)
{
    if (est_vide(p)) {
        return defaut;
    }
    return depiler(p);
}

int main(void)
{
    Pile p;
    initialiser(&p);
    printf("%d\n", depiler_ou(&p, -1));
    empiler(&p, 42);
    printf("%d\n", depiler_ou(&p, -1));
    return 0;
}
