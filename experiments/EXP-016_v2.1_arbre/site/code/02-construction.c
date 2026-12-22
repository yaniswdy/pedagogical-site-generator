#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

int main(void)
{
    /* Pour rester court, on ne teste pas ici le cas où
       nouveau_noeud renvoie NULL (mémoire épuisée). */
    Noeud *racine = nouveau_noeud(8);
    Noeud *n3 = nouveau_noeud(3);
    Noeud *n10 = nouveau_noeud(10);
    Noeud *n1 = nouveau_noeud(1);
    Noeud *n6 = nouveau_noeud(6);

    racine->gauche = n3;        /* chaque nœud est accroché sous son parent */
    racine->droite = n10;
    n3->gauche = n1;
    n3->droite = n6;

    printf("racine : %d\n", racine->valeur);
    printf("fils gauche : %d\n", racine->gauche->valeur);
    printf("petit-fils : %d\n", racine->gauche->droite->valeur);
    if (racine->droite->gauche == NULL) {
        printf("le noeud %d n'a pas de fils gauche\n", racine->droite->valeur);
    }

    liberer_arbre(racine);      /* chaque nouveau_noeud a son free */
    return 0;
}
