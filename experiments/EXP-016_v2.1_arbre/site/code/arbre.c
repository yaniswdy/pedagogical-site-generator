#include <stdlib.h>
#include "arbre.h"

Noeud *nouveau_noeud(int valeur)
{
    Noeud *n = malloc(sizeof(Noeud));
    if (n == NULL) {
        return NULL;            /* plus de mémoire : l'appelant doit tester */
    }
    n->valeur = valeur;
    n->gauche = NULL;           /* un nouveau nœud est une feuille */
    n->droite = NULL;
    return n;
}

void liberer_arbre(Noeud *a)
{
    if (a == NULL) {
        return;                 /* arbre vide : rien à libérer */
    }
    liberer_arbre(a->gauche);   /* d'abord les deux sous-arbres... */
    liberer_arbre(a->droite);
    free(a);                    /* ...puis le nœud lui-même */
}

bool inserer(Noeud **a, int valeur)
{
    if (*a == NULL) {
        /* place vide trouvée : le nouveau nœud y est accroché */
        *a = nouveau_noeud(valeur);
        return *a != NULL;
    }
    if (valeur < (*a)->valeur) {
        return inserer(&(*a)->gauche, valeur);
    }
    if (valeur > (*a)->valeur) {
        return inserer(&(*a)->droite, valeur);
    }
    return false;               /* valeur déjà présente : pas de doublon */
}

bool contient(Noeud *a, int valeur)
{
    while (a != NULL) {
        if (valeur == a->valeur) {
            return true;
        }
        if (valeur < a->valeur) {
            a = a->gauche;      /* plus petite : seulement à gauche */
        } else {
            a = a->droite;      /* plus grande : seulement à droite */
        }
    }
    return false;
}
