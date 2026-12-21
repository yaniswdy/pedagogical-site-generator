#include <stdio.h>
#include "pile.h"

int vider_et_sommer(Pile *p)
{
    int somme = 0;
    while (!est_vide(p)) {      /* la condition protège chaque appel à depiler */
        somme += depiler(p);
    }
    return somme;               /* pile vide au départ : la boucle ne tourne pas, on renvoie 0 */
}

int main(void)
{
    Pile p;
    initialiser(&p);
    empiler(&p, 4);
    empiler(&p, 5);
    empiler(&p, 6);
    int s = vider_et_sommer(&p);
    printf("%d %d\n", s, taille(&p));

    Pile q;
    initialiser(&q);
    int t = vider_et_sommer(&q);
    printf("%d %d\n", t, taille(&q));

    Pile r;
    initialiser(&r);
    empiler(&r, -3);
    int u = vider_et_sommer(&r);
    printf("%d %d\n", u, taille(&r));
    return 0;
}
