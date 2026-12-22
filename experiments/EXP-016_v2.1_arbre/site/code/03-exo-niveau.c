#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

/* Affiche, de gauche à droite, les valeurs des nœuds de profondeur k. */
void afficher_niveau(Noeud *a, int k)
{
    if (a == NULL) {
        return;                     /* plus rien sous ce chemin */
    }
    if (k == 0) {
        printf("%d ", a->valeur);   /* on est à la bonne profondeur */
        return;                     /* inutile de descendre plus bas */
    }
    afficher_niveau(a->gauche, k - 1);   /* un niveau plus bas, */
    afficher_niveau(a->droite, k - 1);   /* il reste k - 1 à descendre */
}

int main(void)
{
    Noeud *racine = nouveau_noeud(1);
    Noeud *n2 = nouveau_noeud(2);
    Noeud *n3 = nouveau_noeud(3);
    Noeud *n4 = nouveau_noeud(4);
    Noeud *n5 = nouveau_noeud(5);
    Noeud *n6 = nouveau_noeud(6);
    racine->gauche = n2;
    racine->droite = n3;
    n2->gauche = n4;
    n2->droite = n5;
    n3->droite = n6;

    int k;
    for (k = 0; k <= 3; k++) {
        printf("niveau %d : ", k);
        afficher_niveau(racine, k);
        printf("\n");
    }
    printf("vide : ");
    afficher_niveau(NULL, 0);
    printf("\n");

    liberer_arbre(racine);
    return 0;
}
