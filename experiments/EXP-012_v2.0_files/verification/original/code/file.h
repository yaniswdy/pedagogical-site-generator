/* file.h : deux représentations d'une file d'entiers (premier entré, premier sorti). */
#ifndef FILE_H
#define FILE_H

#include <stdbool.h>

#define CAPACITE 8

/* File dans un tableau circulaire de CAPACITE cases.
   Invariants : 0 <= tete < CAPACITE et 0 <= taille <= CAPACITE.
   Les éléments occupent les cases tete, tete + 1, ..., tete + taille - 1,
   chaque indice étant pris modulo CAPACITE. */
typedef struct {
    int donnees[CAPACITE];
    int tete;    /* indice du premier élément (le prochain à sortir) */
    int taille;  /* nombre d'éléments présents */
} File;

void initialiser(File *f);
bool est_vide(File *f);
bool est_pleine(File *f);
bool enfiler(File *f, int v);   /* false si la file est pleine */
bool defiler(File *f);          /* false si la file est vide */
int premier(File *f);           /* précondition : file non vide */
int longueur(File *f);          /* nombre d'éléments */

/* File chaînée : une suite de maillons alloués sur le tas. */
typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;
} Maillon;

/* Invariants : tete == NULL si et seulement si queue == NULL si et seulement si taille == 0.
   Sinon, queue désigne le dernier maillon et queue->suivant == NULL. */
typedef struct {
    Maillon *tete;   /* premier maillon (le prochain à sortir) */
    Maillon *queue;  /* dernier maillon (le dernier entré) */
    int taille;
} FileChainee;

void fc_initialiser(FileChainee *f);
bool fc_est_vide(FileChainee *f);
bool fc_enfiler(FileChainee *f, int v);  /* false si malloc échoue */
bool fc_defiler(FileChainee *f);         /* false si la file est vide */
int fc_premier(FileChainee *f);          /* précondition : file non vide */
void fc_vider(FileChainee *f);           /* libère tous les maillons */

#endif
