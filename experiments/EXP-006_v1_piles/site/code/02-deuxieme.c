#include <stdio.h>
#include "pile.h"

int deuxieme(Pile *p)
{
    int s = depiler(p);   /* on retire provisoirement le sommet */
    int d = sommet(p);    /* l'élément du dessous est maintenant au sommet */
    empiler(p, s);        /* on remet l'ancien sommet : la pile est inchangée */
    return d;
}

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 1);
    empiler(&p, 2);
    empiler(&p, 3);
    int d = deuxieme(&p);
    printf("%d %d %d\n", d, taille(&p), sommet(&p));

    Pile q;
    initialiser(&q);
    empiler(&q, 7);
    empiler(&q, 9);
    int e = deuxieme(&q);
    printf("%d %d %d\n", e, taille(&q), sommet(&q));
    return 0;
}
