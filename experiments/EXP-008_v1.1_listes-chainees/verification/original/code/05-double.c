#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/* Liste doublement chaînée, avec un pointeur de tête et un pointeur de queue. */
typedef struct CelluleD {
    int valeur;
    struct CelluleD *prec;      /* cellule précédente, NULL pour la tête */
    struct CelluleD *suivant;   /* cellule suivante, NULL pour la queue */
} CelluleD;

typedef struct {
    CelluleD *tete;
    CelluleD *queue;
} ListeD;

/* Ajout en queue en O(1) grâce au pointeur de queue. */
bool ajouter_queue_d(ListeD *l, int v)
{
    CelluleD *c = malloc(sizeof(CelluleD));
    if (c == NULL) {
        return false;
    }
    c->valeur = v;
    c->suivant = NULL;
    c->prec = l->queue;
    if (l->queue == NULL) {
        l->tete = c;            /* liste vide : c est aussi la tête */
    } else {
        l->queue->suivant = c;
    }
    l->queue = c;
    return true;
}

/* Retire la cellule c, dont on connaît l'adresse, en O(1). */
void retirer_d(ListeD *l, CelluleD *c)
{
    if (c->prec == NULL) {
        l->tete = c->suivant;   /* c était la tête */
    } else {
        c->prec->suivant = c->suivant;
    }
    if (c->suivant == NULL) {
        l->queue = c->prec;     /* c était la queue */
    } else {
        c->suivant->prec = c->prec;
    }
    free(c);
}

void afficher_d(ListeD *l)
{
    for (CelluleD *p = l->tete; p != NULL; p = p->suivant) {
        printf("%d <-> ", p->valeur);
    }
    printf("NULL\n");
    for (CelluleD *p = l->queue; p != NULL; p = p->prec) {  /* parcours à rebours */
        printf("%d <-> ", p->valeur);
    }
    printf("NULL\n");
}

void liberer_d(ListeD *l)
{
    while (l->tete != NULL) {
        retirer_d(l, l->tete);
    }
}

int main(void)
{
    ListeD l = { NULL, NULL };
    ajouter_queue_d(&l, 1);
    ajouter_queue_d(&l, 2);
    ajouter_queue_d(&l, 3);
    afficher_d(&l);

    retirer_d(&l, l.tete->suivant);   /* une cellule du milieu */
    afficher_d(&l);
    retirer_d(&l, l.queue);           /* la queue */
    afficher_d(&l);
    retirer_d(&l, l.tete);            /* la dernière restante */
    afficher_d(&l);

    liberer_d(&l);
    return 0;
}
