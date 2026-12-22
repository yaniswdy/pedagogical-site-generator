#ifndef ARBRE_H
#define ARBRE_H

#include <stdbool.h>

/* Un nœud d'arbre binaire d'entiers.
   L'arbre vide est représenté par le pointeur NULL. */
typedef struct Noeud {
    int valeur;
    struct Noeud *gauche;   /* sous-arbre gauche, NULL s'il est vide */
    struct Noeud *droite;   /* sous-arbre droit, NULL s'il est vide */
} Noeud;

/* Crée une feuille contenant valeur ; renvoie NULL si la mémoire manque. */
Noeud *nouveau_noeud(int valeur);

/* Libère tous les nœuds de l'arbre a (ordre suffixe). */
void liberer_arbre(Noeud *a);

/* Arbre binaire de recherche : ajoute valeur si elle est absente.
   Renvoie true si un nœud a été ajouté, false sinon (doublon ou mémoire). */
bool inserer(Noeud **a, int valeur);

/* Arbre binaire de recherche : indique si valeur est présente. */
bool contient(Noeud *a, int valeur);

#endif
