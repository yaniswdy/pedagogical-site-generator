/* Table à adressage ouvert dont le tableau grandit quand la charge
   dépasserait 3/4 : toutes les clés sont alors réinsérées (rehachage).
   Version sans suppression, pour rester courte. */
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define LIBRE (-1)

typedef struct {
    int *cles;          /* tableau alloué de capacite cases */
    int capacite;
    int taille;
} TableDyn;

/* Alloue un tableau de capacite cases LIBRE, ou renvoie NULL. */
static int *nouvelles_cases(int capacite)
{
    int *cles = malloc((size_t)capacite * sizeof(int));
    if (cles != NULL) {
        for (int i = 0; i < capacite; i++) {
            cles[i] = LIBRE;
        }
    }
    return cles;
}

bool creer_dyn(TableDyn *t, int capacite)
{
    t->cles = nouvelles_cases(capacite);
    t->capacite = capacite;
    t->taille = 0;
    return t->cles != NULL;
}

/* Range une clé absente ; il reste toujours au moins une case LIBRE. */
static void placer(TableDyn *t, int cle)
{
    int i = cle % t->capacite;
    while (t->cles[i] != LIBRE) {
        i = (i + 1) % t->capacite;
    }
    t->cles[i] = cle;
    t->taille++;
}

/* Rehachage : capacité 2c + 1. Chaque clé est réinsérée, car son
   indice cle % capacite change avec la capacité. */
static bool agrandir(TableDyn *t)
{
    int ancienne_capacite = t->capacite;
    int *anciennes = t->cles;
    int *cles = nouvelles_cases(2 * ancienne_capacite + 1);
    if (cles == NULL) {
        return false;               /* l'ancienne table reste utilisable */
    }
    t->cles = cles;
    t->capacite = 2 * ancienne_capacite + 1;
    t->taille = 0;
    for (int i = 0; i < ancienne_capacite; i++) {
        if (anciennes[i] != LIBRE) {
            placer(t, anciennes[i]);
        }
    }
    free(anciennes);
    return true;
}

bool chercher_dyn(TableDyn *t, int cle)
{
    int i = cle % t->capacite;
    for (int k = 0; k < t->capacite; k++) {
        if (t->cles[i] == cle) {
            return true;
        }
        if (t->cles[i] == LIBRE) {
            return false;
        }
        i = (i + 1) % t->capacite;
    }
    return false;
}

bool inserer_dyn(TableDyn *t, int cle)
{
    if (cle < 0 || chercher_dyn(t, cle)) {
        return false;
    }
    /* La charge après insertion dépasserait-elle 3/4 ?
       (taille + 1) / capacite > 3 / 4, calculé en entiers. */
    if (4 * (t->taille + 1) > 3 * t->capacite && !agrandir(t)) {
        return false;
    }
    placer(t, cle);
    return true;
}

void detruire_dyn(TableDyn *t)
{
    free(t->cles);
    t->cles = NULL;
    t->capacite = 0;
    t->taille = 0;
}

int main(void)
{
    TableDyn t;
    if (!creer_dyn(&t, 5)) {
        return 1;
    }
    for (int cle = 0; cle < 40; cle += 3) {
        int avant = t.capacite;
        inserer_dyn(&t, cle);
        if (t.capacite != avant) {
            printf("cle %d : capacite %d -> %d\n", cle, avant, t.capacite);
        }
    }
    printf("taille %d, capacite %d\n", t.taille, t.capacite);
    printf("27 present : %d\n", chercher_dyn(&t, 27));
    detruire_dyn(&t);
    return 0;
}
