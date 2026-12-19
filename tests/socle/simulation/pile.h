/* Version C réelle des opérations décrites dans notions.js : sert à comparer la simulation à GCC. */
#ifndef PILE_H
#define PILE_H
#include <stdbool.h>
#include <stdio.h>
#define CAPACITE 6
typedef struct { int donnees[CAPACITE]; int sommet; } Pile;
static inline void initialiser(Pile *p) { p->sommet = 0; }
static inline bool est_vide(const Pile *p) { return p->sommet == 0; }
static inline bool empiler(Pile *p, int v) { if (p->sommet == CAPACITE) return false; p->donnees[p->sommet++] = v; return true; }
static inline int depiler(Pile *p) { return p->donnees[--p->sommet]; }
static inline int sommet(const Pile *p) { return p->donnees[p->sommet - 1]; }
static inline void afficher_pile(const Pile *p) { printf("["); for (int i = 0; i < p->sommet; i++) printf(" %d", p->donnees[i]); printf(" ]\n"); }
#endif
