#include <stdio.h>
#include <stdlib.h>
#include "liste.h"

Maillon *ajouter_tete(Maillon *liste, int valeur)
{
    Maillon *m = malloc(sizeof *m);
    if (m == NULL) {               /* malloc peut échouer : on le vérifie toujours */
        fprintf(stderr, "ajouter_tete : mémoire insuffisante\n");
        exit(EXIT_FAILURE);
    }
    m->valeur = valeur;
    m->suivant = liste;            /* l'ancienne liste devient la suite du nouveau maillon */
    return m;
}
