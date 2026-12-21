/* liste.h : listes simplement chaînées d'entiers.
   Une liste est désignée par l'adresse de sa première cellule (sa tête).
   La liste vide est représentée par le pointeur NULL. */
#ifndef LISTE_H
#define LISTE_H

#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct Cellule {
    int valeur;               /* la donnée portée par la cellule */
    struct Cellule *suivant;  /* la cellule suivante, ou NULL pour la dernière */
} Cellule;

/* Alloue une cellule isolée (suivant = NULL). Renvoie NULL si la mémoire manque. */
Cellule *creer_cellule(int v);

/* Ajoute v au début de la liste. Renvoie false si la mémoire manque. O(1). */
bool inserer_tete(Cellule **liste, int v);

/* Ajoute v à la fin de la liste. Renvoie false si la mémoire manque. O(n). */
bool inserer_queue(Cellule **liste, int v);

/* Retire et libère la première cellule. Renvoie false si la liste est vide. O(1). */
bool supprimer_tete(Cellule **liste);

/* Retire et libère la première cellule qui contient v. Renvoie false si v est absente. O(n). */
bool supprimer(Cellule **liste, int v);

/* Nombre de cellules de la liste. O(n). */
int longueur(Cellule *liste);

/* Adresse de la première cellule qui contient v, ou NULL. O(n). */
Cellule *rechercher(Cellule *liste, int v);

/* Affiche la liste sous la forme « 3 -> 5 -> NULL ». O(n). */
void afficher(Cellule *liste);

/* Libère toutes les cellules et remet la liste à NULL. O(n). */
void liberer(Cellule **liste);

#endif
