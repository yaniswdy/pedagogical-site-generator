#include <stdio.h>
#include "abr.h"

int main(void)
{
    /* Trois noeuds reliés à la main. Pour rester court, on ne teste
       pas ici le NULL que renverrait nouveau_noeud si la mémoire
       manquait : inserer (chapitre 3) le fait. */
    Noeud *racine = nouveau_noeud(8);
    racine->gauche = nouveau_noeud(3);   /* 3 < 8 : à gauche */
    racine->droit = nouveau_noeud(10);   /* 10 > 8 : à droite */
    printf("%d\n", racine->gauche->cle);
    printf("%d\n", taille(racine));
    liberer_arbre(&racine);              /* racine vaut ensuite NULL */
    return 0;
}
