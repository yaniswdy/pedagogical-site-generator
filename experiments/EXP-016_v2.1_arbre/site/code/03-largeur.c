#include <stdio.h>
#include <stdlib.h>
#include "arbre.h"

#define CAPACITE 100

/* Parcours en largeur : niveau par niveau, de gauche à droite.
   Une file (premier entré, premier sorti) mémorise les nœuds à visiter.
   Ici la file est un simple tableau : l'arbre doit avoir au plus
   CAPACITE nœuds. */
void afficher_largeur(Noeud *a)
{
    Noeud *file[CAPACITE];
    int tete = 0;                   /* indice du prochain nœud à sortir */
    int queue = 0;                  /* indice de la prochaine case libre */

    if (a == NULL) {
        return;
    }
    file[queue++] = a;
    while (tete < queue) {
        Noeud *n = file[tete++];    /* on sort le plus ancien */
        printf("%d ", n->valeur);
        if (n->gauche != NULL) {
            file[queue++] = n->gauche;
        }
        if (n->droite != NULL) {
            file[queue++] = n->droite;
        }
    }
    printf("\n");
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

    afficher_largeur(racine);
    afficher_largeur(NULL);         /* arbre vide : n'affiche rien */

    liberer_arbre(racine);
    return 0;
}
