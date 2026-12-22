#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

/* Préfixe : le nœud, puis son sous-arbre gauche, puis son sous-arbre droit. */
void afficher_prefixe(Noeud *a)
{
    if (a == NULL) {
        return;                     /* cas d'arrêt : arbre vide */
    }
    printf("%d ", a->valeur);
    afficher_prefixe(a->gauche);
    afficher_prefixe(a->droite);
}

/* Infixe : le sous-arbre gauche, puis le nœud, puis le sous-arbre droit. */
void afficher_infixe(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    afficher_infixe(a->gauche);
    printf("%d ", a->valeur);
    afficher_infixe(a->droite);
}

/* Suffixe : les deux sous-arbres d'abord, le nœud en dernier. */
void afficher_suffixe(Noeud *a)
{
    if (a == NULL) {
        return;
    }
    afficher_suffixe(a->gauche);
    afficher_suffixe(a->droite);
    printf("%d ", a->valeur);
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

    afficher_prefixe(racine);
    printf("\n");
    afficher_infixe(racine);
    printf("\n");
    afficher_suffixe(racine);
    printf("\n");

    liberer_arbre(racine);
    return 0;
}
