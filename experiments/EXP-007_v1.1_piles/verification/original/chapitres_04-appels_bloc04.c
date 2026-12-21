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