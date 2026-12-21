/* file.c : opérations des deux représentations d'une file. */
#include <assert.h>
#include <stdlib.h>
#include "file.h"

/* ---------- File dans un tableau circulaire ---------- */

void initialiser(File *f)
{
    f->tete = 0;
    f->taille = 0;   /* les cases de donnees restent indéterminées : on ne les lit jamais */
}

bool est_vide(File *f)
{
    return f->taille == 0;
}

bool est_pleine(File *f)
{
    return f->taille == CAPACITE;
}

bool enfiler(File *f, int v)
{
    if (est_pleine(f)) {
        return false;                                   /* aucune case libre */
    }
    int libre = (f->tete + f->taille) % CAPACITE;       /* première case libre, juste après le dernier */
    f->donnees[libre] = v;
    f->taille++;
    return true;
}

bool defiler(File *f)
{
    if (est_vide(f)) {
        return false;                                   /* rien à retirer */
    }
    f->tete = (f->tete + 1) % CAPACITE;                 /* la tête avance d'une case, en faisant le tour */
    f->taille--;
    return true;
}

int premier(File *f)
{
    assert(!est_vide(f));                               /* précondition : au moins un élément */
    return f->donnees[f->tete];
}

int longueur(File *f)
{
    return f->taille;
}

/* ---------- File chaînée ---------- */

void fc_initialiser(FileChainee *f)
{
    f->tete = NULL;
    f->queue = NULL;
    f->taille = 0;
}

bool fc_est_vide(FileChainee *f)
{
    return f->tete == NULL;
}

bool fc_enfiler(FileChainee *f, int v)
{
    Maillon *m = malloc(sizeof(Maillon));
    if (m == NULL) {
        return false;                                   /* plus de mémoire : la file est inchangée */
    }
    m->valeur = v;
    m->suivant = NULL;                                  /* le nouveau maillon sera le dernier */
    if (f->queue == NULL) {
        f->tete = m;                                    /* file vide : il est aussi le premier */
    } else {
        f->queue->suivant = m;                          /* on l'accroche après l'ancien dernier */
    }
    f->queue = m;
    f->taille++;
    return true;
}

bool fc_defiler(FileChainee *f)
{
    if (f->tete == NULL) {
        return false;
    }
    Maillon *ancien = f->tete;
    f->tete = ancien->suivant;
    if (f->tete == NULL) {
        f->queue = NULL;                                /* la file devient vide : queue ne doit pas pendre */
    }
    free(ancien);
    f->taille--;
    return true;
}

int fc_premier(FileChainee *f)
{
    assert(f->tete != NULL);                            /* précondition : au moins un élément */
    return f->tete->valeur;
}

void fc_vider(FileChainee *f)
{
    while (fc_defiler(f)) {
        /* chaque appel libère un maillon */
    }
}
