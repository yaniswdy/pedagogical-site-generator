/* Version C réelle des opérations décrites dans notions.js : sert à comparer la simulation à GCC. */
#ifndef LISTE_H
#define LISTE_H
#include <stdio.h>
#include <stdlib.h>
typedef struct Maillon { int valeur; struct Maillon *suivant; } Maillon;
static inline void inserer_tete(Maillon **tete, int v) { Maillon *m = malloc(sizeof *m); if (!m) exit(1); m->valeur = v; m->suivant = *tete; *tete = m; }
static inline void supprimer_tete(Maillon **tete) { Maillon *m = *tete; *tete = m->suivant; free(m); }
static inline void afficher_liste(const Maillon *m) { for (; m; m = m->suivant) printf("%d -> ", m->valeur); printf("NULL\n"); }
#endif
