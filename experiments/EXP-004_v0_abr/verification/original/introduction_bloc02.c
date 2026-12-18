
#include <stdlib.h>

typedef struct noeud {
    int cle;                 /* la clé stockée dans le nœud      */
    struct noeud *gauche;    /* sous-arbre gauche (NULL si vide) */
    struct noeud *droit;     /* sous-arbre droit  (NULL si vide) */
} Noeud;

typedef Noeud *Arbre;        /* un arbre = un pointeur vers sa racine */

/* Alloue un nouveau nœud et l'initialise. */
Arbre nouveau_noeud(int cle, Arbre g, Arbre d) {
    Arbre n = malloc(sizeof(Noeud));
    if (n == NULL) exit(EXIT_FAILURE);   /* plus de mémoire */
    n->cle = cle;
    n->gauche = g;
    n->droit = d;
    return n;
}

/* Construction de l'arbre de la figure ci-dessus. */
Arbre exemple(void) {
    return nouveau_noeud(8,
        nouveau_noeud(3, nouveau_noeud(1, NULL, NULL),
                         nouveau_noeud(6, nouveau_noeud(4, NULL, NULL),
                                          nouveau_noeud(7, NULL, NULL))),
        nouveau_noeud(10, NULL,
                          nouveau_noeud(14, nouveau_noeud(13, NULL, NULL), NULL)));
}
