#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

void afficher_suffixe(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    afficher_suffixe(a->gauche);
    afficher_suffixe(a->droite);
    printf("%d ", a->valeur);       /* le nœud passe après ses deux sous-arbres */
}

int main(void)
{
    Noeud *racine = nouveau_noeud(7);
    Noeud *n4 = nouveau_noeud(4);
    Noeud *n9 = nouveau_noeud(9);
    Noeud *n2 = nouveau_noeud(2);
    Noeud *n8 = nouveau_noeud(8);
    Noeud *n5 = nouveau_noeud(5);
    racine->gauche = n4;
    racine->droite = n9;
    n4->droite = n2;
    n9->gauche = n8;
    n9->droite = n5;

    afficher_suffixe(racine);
    printf("\n");

    liberer_arbre(racine);
    return 0;
}
