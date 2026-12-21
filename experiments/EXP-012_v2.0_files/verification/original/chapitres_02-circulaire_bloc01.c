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