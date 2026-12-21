/* liste.h : liste simplement chaînée d'entiers, utilisée au chapitre 6.
   Une liste est soit vide (NULL), soit un maillon suivi d'une liste :
   c'est une structure récursive. */
#ifndef LISTE_H
#define LISTE_H

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;   /* reste de la liste, NULL si c'est le dernier maillon */
} Maillon;

/* Crée un maillon contenant valeur, placé devant liste, et renvoie la nouvelle tête.
   Arrête le programme si la mémoire manque. */
Maillon *ajouter_tete(Maillon *liste, int valeur);

#endif
