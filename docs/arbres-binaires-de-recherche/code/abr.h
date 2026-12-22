#ifndef ABR_H
#define ABR_H

#include <stdbool.h>

/* Un noeud d'arbre binaire de recherche.
   L'arbre vide est représenté par le pointeur NULL. */
typedef struct Noeud {
    int cle;                /* la valeur rangée dans le noeud */
    struct Noeud *gauche;   /* sous-arbre gauche : clés strictement plus petites */
    struct Noeud *droit;    /* sous-arbre droit : clés strictement plus grandes */
} Noeud;

/* Crée une feuille contenant cle ; renvoie NULL si la mémoire manque. */
Noeud *nouveau_noeud(int cle);

/* Ajoute cle à l'arbre. Renvoie false si la clé est déjà présente
   (pas de doublon) ou si la mémoire manque, true sinon. */
bool inserer(Noeud **racine, int cle);

/* Renvoie true si cle est dans l'arbre. */
bool rechercher(Noeud *racine, int cle);

/* Retire cle de l'arbre. Renvoie false si elle n'y était pas. */
bool supprimer(Noeud **racine, int cle);

/* Plus petite clé ; l'arbre ne doit pas être vide. */
int minimum(Noeud *racine);

/* Nombre de noeuds. */
int taille(Noeud *racine);

/* Hauteur : -1 pour l'arbre vide, 0 pour un noeud seul. */
int hauteur(Noeud *racine);

/* Affiche les clés en ordre infixe (croissant), séparées par une espace. */
void afficher_infixe(Noeud *racine);

/* Libère tous les noeuds et remet la racine à NULL. */
void liberer_arbre(Noeud **racine);

#endif
