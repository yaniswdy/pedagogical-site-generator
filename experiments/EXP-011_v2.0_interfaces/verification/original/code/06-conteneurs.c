#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

/* L'interface : une table de pointeurs de fonctions.
   donnees désigne la structure propre à chaque implémentation ;
   le code client ne sait pas ce qu'elle contient. */
typedef struct {
    const char *nom;
    bool (*ajouter)(void *donnees, int v);      /* false si plein */
    bool (*est_vide)(const void *donnees);
    int (*retirer)(void *donnees);              /* précondition : non vide */
} Conteneur;

/* Implémentation 1 : le module pile, adapté à l'interface.
   Un void * se convertit implicitement en Pile * : aucun cast n'est requis. */
static bool lifo_ajouter(void *donnees, int v)
{
    return pile_empiler(donnees, v);
}

static bool lifo_est_vide(const void *donnees)
{
    return pile_est_vide(donnees);
}

static int lifo_retirer(void *donnees)
{
    return pile_depiler(donnees);
}

static const Conteneur CONTENEUR_PILE = { "pile", lifo_ajouter, lifo_est_vide, lifo_retirer };

/* Implémentation 2 : une file circulaire, écrite ici. */
#define FILE_CAPACITE 6

typedef struct {
    int donnees[FILE_CAPACITE];
    int debut;                  /* indice de l'élément le plus ancien */
    int taille;
} File;

static bool fifo_ajouter(void *donnees, int v)
{
    File *f = donnees;
    if (f->taille == FILE_CAPACITE) {
        return false;
    }
    f->donnees[(f->debut + f->taille) % FILE_CAPACITE] = v;
    f->taille++;
    return true;
}

static bool fifo_est_vide(const void *donnees)
{
    const File *f = donnees;
    return f->taille == 0;
}

static int fifo_retirer(void *donnees)
{
    File *f = donnees;
    int v = f->donnees[f->debut];
    f->debut = (f->debut + 1) % FILE_CAPACITE;
    f->taille--;
    return v;
}

static const Conteneur CONTENEUR_FILE = { "file", fifo_ajouter, fifo_est_vide, fifo_retirer };

/* Code client : il ne connaît que Conteneur.
   Le même code donne deux comportements selon la table reçue. */
static void traiter(const Conteneur *c, void *donnees)
{
    int i;
    for (i = 1; i <= 4; i++) {
        c->ajouter(donnees, i);
    }
    printf("%s :", c->nom);
    while (!c->est_vide(donnees)) {
        printf(" %d", c->retirer(donnees));
    }
    printf("\n");
}

int main(void)
{
    Pile p;
    File f = { { 0 }, 0, 0 };
    pile_initialiser(&p);
    traiter(&CONTENEUR_PILE, &p);
    traiter(&CONTENEUR_FILE, &f);
    return 0;
}
