/* AJOUT ÉVALUATEUR : cas limites de la file chaînée (file.c) et de la correction du défi 5 (retirer_en_tete). */
#include <stdio.h>
#include "file.h"
#include "chapitres_05-chainee_bloc07.c"

static void montrer(FileChainee *f) { printf("[taille=%d tete=%s queue=%s :", f->taille, f->tete ? "M" : "NULL", f->queue ? "M" : "NULL"); for (Maillon *m = f->tete; m; m = m->suivant) printf(" %d", m->valeur); printf("]\n"); }

int main(void)
{
    FileChainee f; fc_initialiser(&f);
    bool d = fc_defiler(&f), r = retirer_en_tete(&f);
    printf("vide : est_vide=%d fc_defiler=%d retirer_en_tete=%d ", fc_est_vide(&f), d, r); montrer(&f);
    fc_enfiler(&f, 1); printf("un élément : premier=%d queue==tete=%d ", fc_premier(&f), f.queue == f.tete); montrer(&f);
    r = retirer_en_tete(&f);
    printf("retirer_en_tete=%d ", r); montrer(&f);
    fc_enfiler(&f, 2); fc_enfiler(&f, 3); printf("réenfilé 2, 3 : "); montrer(&f);
    for (int i = 0; i < 10000; i++) fc_enfiler(&f, i);
    int n = 0; while (fc_defiler(&f)) n++;
    printf("10002 éléments défilés : %d ; ", n); montrer(&f);
    fc_enfiler(&f, 7); fc_enfiler(&f, 8); fc_vider(&f); printf("fc_vider : "); montrer(&f);
    fc_vider(&f); printf("fc_vider sur file vide : "); montrer(&f);
    return 0;
}
