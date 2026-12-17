
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define CAPACITE_INITIALE 4

typedef struct {
    int *donnees;    /* tableau alloué sur le tas */
    int  hauteur;    /* nombre d'éléments */
    int  capacite;   /* nombre de cases allouées ; invariant : hauteur <= capacite */
} PileDyn;

static void erreur(const char *message) {
    fprintf(stderr, "%s\n", message);
    exit(EXIT_FAILURE);
}

void pile_init(PileDyn *p) {
    p->donnees = malloc(CAPACITE_INITIALE * sizeof(int));
    if (p->donnees == NULL) erreur("pile_init : mémoire insuffisante");
    p->hauteur  = 0;
    p->capacite = CAPACITE_INITIALE;
}

/* Double la capacité. Coût O(n) : realloc peut devoir recopier les n éléments. */
static void agrandir(PileDyn *p) {
    int nouvelle = 2 * p->capacite;
    /* On passe par une variable temporaire : si realloc échoue, il renvoie NULL
       mais l'ancien bloc reste valide ; écrire p->donnees = realloc(...) le perdrait. */
    int *t = realloc(p->donnees, nouvelle * sizeof(int));
    if (t == NULL) erreur("agrandir : mémoire insuffisante");
    p->donnees  = t;
    p->capacite = nouvelle;
}

/* O(1) amorti (voir section suivante) */
void empiler(PileDyn *p, int x) {
    if (p->hauteur == p->capacite)
        agrandir(p);
    p->donnees[p->hauteur++] = x;   /* écrit en case hauteur, puis incrémente */
}

/* O(1) */
int depiler(PileDyn *p) {
    if (p->hauteur == 0) erreur("depiler : pile vide");
    return p->donnees[--p->hauteur]; /* décrémente, puis lit la case */
}

int sommet(const PileDyn *p) {
    if (p->hauteur == 0) erreur("sommet : pile vide");
    return p->donnees[p->hauteur - 1];
}

bool pile_est_vide(const PileDyn *p) {
    return p->hauteur == 0;
}

/* Libère la mémoire : à appeler quand on n'a plus besoin de la pile. */
void pile_liberer(PileDyn *p) {
    free(p->donnees);
    p->donnees  = NULL;
    p->hauteur  = 0;
    p->capacite = 0;
}

int main(void) {
    PileDyn p;
    pile_init(&p);
    for (int i = 1; i <= 1000; i++)  /* bien plus que la capacité initiale */
        empiler(&p, i);
    printf("sommet = %d, capacite = %d\n", sommet(&p), p.capacite); /* 1000, 1024 */
    pile_liberer(&p);
    return 0;
}
