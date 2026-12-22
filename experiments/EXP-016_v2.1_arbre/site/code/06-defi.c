#include <stdio.h>
#include <stdbool.h>
#include "arbre.h"

/* Vrai si a est un ABR dont toutes les valeurs v vérifient min < v < max. */
bool est_abr_entre(Noeud *a, int min, int max)
{
    if (a == NULL) {
        return true;                    /* l'arbre vide est un ABR */
    }
    if (a->valeur <= min || a->valeur >= max) {
        return false;                   /* hors de l'intervalle permis */
    }
    /* à gauche, tout doit être < a->valeur ; à droite, tout doit être > a->valeur */
    if (!est_abr_entre(a->gauche, min, a->valeur)) {
        return false;                   /* le sous-arbre gauche est fautif */
    }
    return est_abr_entre(a->droite, a->valeur, max);
}

int main(void)
{
    printf("vide : %d\n", est_abr_entre(NULL, -1000, 1000));

    Noeud *s = nouveau_noeud(5);
    printf("seul : %d\n", est_abr_entre(s, -1000, 1000));
    liberer_arbre(s);

    /* 8(3(1,6),10(.,14)) : un ABR */
    Noeud *a = nouveau_noeud(8);
    a->gauche = nouveau_noeud(3);
    a->droite = nouveau_noeud(10);
    a->gauche->gauche = nouveau_noeud(1);
    a->gauche->droite = nouveau_noeud(6);
    a->droite->droite = nouveau_noeud(14);
    printf("abr : %d\n", est_abr_entre(a, -1000, 1000));
    liberer_arbre(a);

    /* 8(3(1,9),10) : 9 est à gauche de 8 */
    Noeud *g = nouveau_noeud(8);
    g->gauche = nouveau_noeud(3);
    g->droite = nouveau_noeud(10);
    g->gauche->gauche = nouveau_noeud(1);
    g->gauche->droite = nouveau_noeud(9);
    printf("faux a gauche : %d\n", est_abr_entre(g, -1000, 1000));
    liberer_arbre(g);

    /* 8(3,10(7,14)) : 7 est à droite de 8 */
    Noeud *d = nouveau_noeud(8);
    d->gauche = nouveau_noeud(3);
    d->droite = nouveau_noeud(10);
    d->droite->gauche = nouveau_noeud(7);
    d->droite->droite = nouveau_noeud(14);
    printf("faux a droite : %d\n", est_abr_entre(d, -1000, 1000));
    liberer_arbre(d);

    /* 8(8,.) et 8(.,8) : doublons */
    Noeud *dg = nouveau_noeud(8);
    dg->gauche = nouveau_noeud(8);
    printf("doublon a gauche : %d\n", est_abr_entre(dg, -1000, 1000));
    liberer_arbre(dg);

    Noeud *dd = nouveau_noeud(8);
    dd->droite = nouveau_noeud(8);
    printf("doublon a droite : %d\n", est_abr_entre(dd, -1000, 1000));
    liberer_arbre(dd);
    return 0;
}
