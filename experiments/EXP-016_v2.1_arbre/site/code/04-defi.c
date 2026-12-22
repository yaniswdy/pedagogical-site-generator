#include <stdio.h>
#include "arbre.h"

int nombre_feuilles(Noeud *a)
{
    if (a == NULL) {
        return 0;                   /* arbre vide : aucune feuille */
    }
    if (a->gauche == NULL && a->droite == NULL) {
        return 1;                   /* a est une feuille */
    }
    int fg = nombre_feuilles(a->gauche);
    int fd = nombre_feuilles(a->droite);
    return fg + fd;                 /* nœud interne : il n'est pas compté */
}

int main(void)
{
    printf("vide : %d\n", nombre_feuilles(NULL));

    Noeud *s = nouveau_noeud(1);
    printf("seul : %d\n", nombre_feuilles(s));
    liberer_arbre(s);

    /* 1(2(4,5),.) : la racine n'a qu'un fils gauche */
    Noeud *g = nouveau_noeud(1);
    g->gauche = nouveau_noeud(2);
    g->gauche->gauche = nouveau_noeud(4);
    g->gauche->droite = nouveau_noeud(5);
    printf("gauche seul : %d\n", nombre_feuilles(g));
    liberer_arbre(g);

    /* 1(.,3(6,7)) : la racine n'a qu'un fils droit */
    Noeud *d = nouveau_noeud(1);
    d->droite = nouveau_noeud(3);
    d->droite->gauche = nouveau_noeud(6);
    d->droite->droite = nouveau_noeud(7);
    printf("droite seul : %d\n", nombre_feuilles(d));
    liberer_arbre(d);

    /* 1(2(4,5),3(.,6)) */
    Noeud *e = nouveau_noeud(1);
    e->gauche = nouveau_noeud(2);
    e->droite = nouveau_noeud(3);
    e->gauche->gauche = nouveau_noeud(4);
    e->gauche->droite = nouveau_noeud(5);
    e->droite->droite = nouveau_noeud(6);
    printf("exemple : %d\n", nombre_feuilles(e));
    liberer_arbre(e);
    return 0;
}
