#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

bool empiler_deux(Pile *p, int a, int b)
{
    if (p->taille + 2 > CAPACITE) {
        return false;          /* pas deux cases libres : on ne touche à rien */
    }
    empiler(p, a);             /* ces deux appels réussissent forcément */
    empiler(p, b);
    return true;
}

/* Programme de test : les quatre essais du défi, dans l'ordre. */
int main(void)
{
    Pile p;

    initialiser(&p);                         /* essai « pile vide » */
    printf("%d\n", empiler_deux(&p, 1, 2));
    printf("%d %d\n", p.taille, sommet(&p));

    initialiser(&p);                         /* essai « une seule place » */
    for (int i = 1; i <= 5; i++) {
        empiler(&p, i);
    }
    printf("%d\n", empiler_deux(&p, 6, 7));
    printf("%d %d\n", p.taille, sommet(&p));

    initialiser(&p);                         /* essai « deux places » */
    for (int i = 1; i <= 4; i++) {
        empiler(&p, i);
    }
    printf("%d\n", empiler_deux(&p, 8, 9));
    printf("%d %d\n", p.taille, sommet(&p));

    initialiser(&p);                         /* essai « pile pleine » */
    for (int i = 1; i <= 6; i++) {
        empiler(&p, i);
    }
    printf("%d\n", empiler_deux(&p, 7, 8));
    printf("%d %d\n", p.taille, sommet(&p));
    return 0;
}
