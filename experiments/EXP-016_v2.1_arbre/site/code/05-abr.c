#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

/* Insertion dans un ABR, version qui renvoie la racine du sous-arbre.
   Usage : racine = ajouter(racine, v); */
Noeud *ajouter(Noeud *a, int v)
{
    if (a == NULL) {
        return nouveau_noeud(v);    /* place vide : nouvelle feuille */
    }
    if (v < a->valeur) {
        Noeud *g = ajouter(a->gauche, v);
        a->gauche = g;              /* racine, éventuellement nouvelle, du sous-arbre */
    } else if (v > a->valeur) {
        Noeud *d = ajouter(a->droite, v);
        a->droite = d;
    }
    return a;                       /* v déjà présente : rien ne change */
}

void afficher_infixe(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    afficher_infixe(a->gauche);
    printf("%d ", a->valeur);
    afficher_infixe(a->droite);
}

int main(void)
{
    Noeud *racine = NULL;
    racine = ajouter(racine, 8);
    racine = ajouter(racine, 3);
    racine = ajouter(racine, 10);
    racine = ajouter(racine, 1);
    racine = ajouter(racine, 6);
    racine = ajouter(racine, 14);
    racine = ajouter(racine, 6);    /* doublon : ignoré */

    afficher_infixe(racine);        /* un ABR en ordre infixe est trié */
    printf("\n");
    printf("contient 6 : %d\n", contient(racine, 6));
    printf("contient 7 : %d\n", contient(racine, 7));

    liberer_arbre(racine);
    return 0;
}
