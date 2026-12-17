
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Maillon {
    int valeur;
    struct Maillon *suivant;   /* maillon situé juste en dessous (NULL pour le fond) */
} Maillon;

typedef struct {
    Maillon *sommet;           /* NULL si la pile est vide */
    int taille;                /* facultatif : permet d'obtenir la taille en O(1) */
} PileChainee;

void pile_init(PileChainee *p) {
    p->sommet = NULL;
    p->taille = 0;
}

bool pile_est_vide(const PileChainee *p) {
    return p->sommet == NULL;
}

/* O(1) : allocation d'un maillon et deux affectations de pointeurs */
void empiler(PileChainee *p, int x) {
    Maillon *m = malloc(sizeof *m);     /* (1) nouveau maillon */
    if (m == NULL) {
        fprintf(stderr, "empiler : mémoire insuffisante\n");
        exit(EXIT_FAILURE);
    }
    m->valeur  = x;
    m->suivant = p->sommet;             /* (2) il pointe vers l'ancien sommet */
    p->sommet  = m;                     /* (3) il devient le sommet */
    p->taille++;
}

/* O(1). Précondition : pile non vide. */
int depiler(PileChainee *p) {
    if (pile_est_vide(p)) {
        fprintf(stderr, "depiler : pile vide\n");
        exit(EXIT_FAILURE);
    }
    Maillon *m = p->sommet;   /* on garde l'adresse du maillon à libérer */
    int x = m->valeur;        /* on lit la valeur AVANT de libérer */
    p->sommet = m->suivant;   /* le maillon du dessous devient le sommet */
    free(m);                  /* m ne doit plus être utilisé après cette ligne */
    p->taille--;
    return x;
}

int sommet(const PileChainee *p) {
    if (pile_est_vide(p)) {
        fprintf(stderr, "sommet : pile vide\n");
        exit(EXIT_FAILURE);
    }
    return p->sommet->valeur;
}

/* Libère tous les maillons : O(n) */
void pile_liberer(PileChainee *p) {
    while (!pile_est_vide(p))
        depiler(p);
}

int main(void) {
    PileChainee p;
    pile_init(&p);
    empiler(&p, 3);
    empiler(&p, 7);
    empiler(&p, 1);
    printf("%d %d\n", depiler(&p), sommet(&p)); /* ordre d'évaluation non spécifié en C ! */
    pile_liberer(&p);
    return 0;
}
