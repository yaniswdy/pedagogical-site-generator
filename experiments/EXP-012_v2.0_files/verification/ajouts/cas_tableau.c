/* AJOUT ÉVALUATEUR : cas limites de la file en tableau circulaire (file.c) et des corrections des défis 3, 4 et 6. */
#include <stdio.h>
#include "file.h"
#include "chapitres_03-operations_bloc07.c"   /* indice_dernier (correction du défi 3) */
#include "chapitres_04-abstrait_bloc03.c"     /* somme (correction du défi 4) */
#include "chapitres_06-final_bloc03.c"        /* survivant (correction du défi final) */

static void montrer(File *f) { printf("[tete=%d taille=%d :", f->tete, f->taille); for (int k = 0; k < f->taille; k++) printf(" %d", f->donnees[(f->tete + k) % CAPACITE]); printf("]\n"); }
static int josephe(int n, int k) { int r = 0; for (int i = 2; i <= n; i++) r = (r + k) % i; return r + 1; }  /* référence indépendante */

int main(void)
{
    File f; initialiser(&f);
    bool d = defiler(&f);
    printf("vide : est_vide=%d defiler=%d longueur=%d ", est_vide(&f), d, longueur(&f)); montrer(&f);
    for (int i = 1; i <= 8; i++) enfiler(&f, i);
    bool e = enfiler(&f, 9);
    printf("pleine : est_pleine=%d enfiler(9)=%d ", est_pleine(&f), e); montrer(&f);
    for (int t = 0; t < 21; t++) { defiler(&f); enfiler(&f, 100 + t); }   /* 21 tours : tete = 21 % 8 = 5 */
    printf("après 21 défiler/enfiler : premier=%d indice_dernier=%d ", premier(&f), indice_dernier(&f)); montrer(&f);
    int s = somme(&f);
    printf("somme=%d ; après somme : ", s); montrer(&f);
    while (defiler(&f)) {}
    s = somme(&f);
    printf("vidée : somme=%d ", s); montrer(&f);
    enfiler(&f, -5); printf("un élément négatif : somme=%d indice_dernier=%d premier=%d\n", somme(&f), indice_dernier(&f), premier(&f));
    int faux = 0, essais = 0;
    for (int n = 1; n <= CAPACITE; n++) for (int k = 1; k <= 12; k++, essais++) if (survivant(n, k) != josephe(n, k)) { faux++; printf("ÉCART survivant(%d,%d)=%d attendu %d\n", n, k, survivant(n, k), josephe(n, k)); }
    printf("survivant : %d cas (n 1..8, k 1..12), %d écart(s) avec la récurrence\n", essais, faux);
    return 0;
}
