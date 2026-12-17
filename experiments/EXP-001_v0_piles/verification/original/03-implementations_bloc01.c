
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define CAPACITE 100

/* Une pile d'entiers de capacité fixe.
   Invariant : 0 <= hauteur <= CAPACITE,
               les éléments sont dans donnees[0 .. hauteur-1],
               donnees[0] est le fond, donnees[hauteur-1] le sommet. */
typedef struct {
    int donnees[CAPACITE];
    int hauteur;            /* nombre d'éléments = indice de la prochaine case libre */
} Pile;

/* Initialise p à la pile vide. O(1) */
void pile_init(Pile *p) {
    p->hauteur = 0;         /* inutile d'effacer le tableau : seules les cases < hauteur comptent */
}

bool pile_est_vide(const Pile *p) {
    return p->hauteur == 0;
}

bool pile_est_pleine(const Pile *p) {
    return p->hauteur == CAPACITE;
}

/* Ajoute x au sommet. O(1) */
void empiler(Pile *p, int x) {
    if (pile_est_pleine(p)) {
        fprintf(stderr, "empiler : débordement de pile\n");
        exit(EXIT_FAILURE);
    }
    p->donnees[p->hauteur] = x;   /* on écrit dans la première case libre... */
    p->hauteur++;                 /* ...qui devient le sommet */
}

/* Retire et renvoie le sommet. Précondition : pile non vide. O(1) */
int depiler(Pile *p) {
    if (pile_est_vide(p)) {
        fprintf(stderr, "depiler : pile vide\n");
        exit(EXIT_FAILURE);
    }
    p->hauteur--;                 /* la case du sommet redevient "libre"... */
    return p->donnees[p->hauteur]; /* ...mais sa valeur est encore lisible */
}

/* Renvoie le sommet sans le retirer. Précondition : pile non vide. O(1) */
int sommet(const Pile *p) {
    if (pile_est_vide(p)) {
        fprintf(stderr, "sommet : pile vide\n");
        exit(EXIT_FAILURE);
    }
    return p->donnees[p->hauteur - 1];
}

int main(void) {
    Pile p;
    pile_init(&p);
    empiler(&p, 3);
    empiler(&p, 7);
    empiler(&p, 1);
    printf("%d\n", depiler(&p));   /* 1 */
    printf("%d\n", sommet(&p));    /* 7 */
    while (!pile_est_vide(&p))
        printf("%d ", depiler(&p)); /* 7 3 */
    printf("\n");
    return 0;
}
