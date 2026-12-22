#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

/* Nombre de nœuds de l'arbre a. */
int taille(Noeud *a)
{
    if (a == NULL) {
        return 0;                   /* l'arbre vide n'a aucun nœud */
    }
    int tg = taille(a->gauche);     /* deux appels séparés : l'ordre */
    int td = taille(a->droite);     /* des calculs est explicite */
    return 1 + tg + td;
}

/* Nombre de nœuds du plus long chemin de la racine à une feuille.
   Convention : l'arbre vide a une hauteur 0, une feuille seule 1. */
int hauteur(Noeud *a)
{
    if (a == NULL) {
        return 0;
    }
    int hg = hauteur(a->gauche);
    int hd = hauteur(a->droite);
    if (hg > hd) {
        return 1 + hg;
    }
    return 1 + hd;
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

    printf("taille : %d\n", taille(racine));
    printf("hauteur : %d\n", hauteur(racine));
    printf("taille du vide : %d\n", taille(NULL));

    liberer_arbre(racine);
    return 0;
}
