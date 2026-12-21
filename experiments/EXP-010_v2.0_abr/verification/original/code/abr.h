#ifndef ABR_H
#define ABR_H

#include <stdbool.h>

/* Un nœud d'arbre binaire de recherche (ABR). */
typedef struct Noeud {
    int cle;               /* la clé rangée dans ce nœud */
    struct Noeud *gauche;  /* sous-arbre gauche : clés strictement plus petites */
    struct Noeud *droit;   /* sous-arbre droit : clés strictement plus grandes */
} Noeud;

/* Un arbre est désigné par un pointeur vers sa racine.
   L'arbre vide est représenté par NULL. Les clés sont toutes distinctes. */

bool inserer(Noeud **racine, int cle);       /* false si la clé est déjà là */
bool contient(Noeud *racine, int cle);
Noeud *rechercher(Noeud *racine, int cle);   /* NULL si absente */
int minimum(Noeud *racine);                  /* précondition : racine != NULL */
int maximum(Noeud *racine);                  /* précondition : racine != NULL */
int taille(Noeud *racine);                   /* nombre de nœuds */
int hauteur(Noeud *racine);                  /* -1 pour l'arbre vide */
void afficher_infixe(Noeud *racine);         /* clés dans l'ordre croissant */
bool supprimer(Noeud **racine, int cle);     /* false si la clé est absente */
void detruire(Noeud **racine);               /* libère tout, *racine devient NULL */

#endif
