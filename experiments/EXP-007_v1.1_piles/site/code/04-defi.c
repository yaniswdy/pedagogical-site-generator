#include <stdio.h>
#include "pile.h"

/* Affiche la pile du fond vers le sommet et la laisse inchangée. */
void afficher_fond_d_abord(Pile *p)
{
    if (est_vide(p)) {
        return;                       /* cas d'arrêt : rien à afficher */
    }
    int v = depiler(p);               /* v reste dans le cadre de cet appel */
    afficher_fond_d_abord(p);         /* affiche d'abord tout ce qui est dessous */
    printf("%d\n", v);
    empiler(p, v);                    /* remet v à sa place */
}

/* Programme de test : les trois essais du défi, dans l'ordre. */
int main(void)
{
    Pile p;

    initialiser(&p);                  /* essai « pile vide » */
    afficher_fond_d_abord(&p);
    printf("%d\n", p.taille);

    empiler(&p, 5);                   /* essai « un élément » */
    afficher_fond_d_abord(&p);
    printf("%d %d\n", p.taille, sommet(&p));

    initialiser(&p);                  /* essai « trois éléments » */
    empiler(&p, 1);
    empiler(&p, 2);
    empiler(&p, 3);
    afficher_fond_d_abord(&p);
    printf("%d %d\n", p.taille, sommet(&p));
    return 0;
}
