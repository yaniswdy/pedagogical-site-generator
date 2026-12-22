#include <stdio.h>
#include "arbre.h"

int somme(Noeud *a)
{
    if (a == NULL) {
        return 0;                   /* élément neutre de l'addition */
    }
    int sg = somme(a->gauche);
    int sd = somme(a->droite);
    return a->valeur + sg + sd;
}

int main(void)
{
    /* cas 1 : arbre vide */
    printf("vide : %d\n", somme(NULL));

    /* cas 2 : l'arbre 1(2(4,5),3(.,6)) */
    Noeud *a = nouveau_noeud(1);
    a->gauche = nouveau_noeud(2);
    a->droite = nouveau_noeud(3);
    a->gauche->gauche = nouveau_noeud(4);
    a->gauche->droite = nouveau_noeud(5);
    a->droite->droite = nouveau_noeud(6);
    printf("exemple : %d\n", somme(a));
    liberer_arbre(a);

    /* cas 3 : valeurs négatives, -3(5,-4) */
    Noeud *b = nouveau_noeud(-3);
    b->gauche = nouveau_noeud(5);
    b->droite = nouveau_noeud(-4);
    printf("negatifs : %d\n", somme(b));
    liberer_arbre(b);
    return 0;
}
