/* AJOUT ÉVALUATEUR : adressage ouvert contre une référence indépendante (200 000 opérations pseudo-aléatoires, clés négatives comprises), sondages recomptés à la main. */
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include "hachage.h"
int main(void)
{
    Table t; bool ref[40] = {false}; int val[40] = {0}, n = 0; long ecarts = 0, pleine = 0, sansvide = 0;
    srand(1);
    for (long op = 0; op < 200000; op++) {
        if (op % 60 == 0) { initialiser(&t); for (int i = 0; i < 40; i++) ref[i] = false; n = 0; }
        int k = rand() % 40, c = k - 20, v = rand() % 1000;
        if (rand() % 5 < 3) {
            bool att = ref[k] || n < TAILLE; if (!att) pleine++;
            if (inserer(&t, c, v) != att) ecarts++;
            if (att) { if (!ref[k]) n++; ref[k] = true; val[k] = v; }
        } else { if (supprimer(&t, c) != ref[k]) ecarts++; if (ref[k]) { ref[k] = false; n--; } }
        int occ = 0, vides = 0; for (int i = 0; i < TAILLE; i++) { occ += t.etats[i] == OCCUPE; vides += t.etats[i] == VIDE; }
        if (t.nb != n || occ != n) ecarts++;
        if (!vides) sansvide++;
        for (int q = 0; q < 40; q++) {
            int cle = q - 20, h = ((cle % 7) + 7) % 7, s = 0;
            if (chercher(&t, cle) != (ref[q] ? val[q] : ABSENT)) ecarts++;
            while (s < 7) { int j = (h + s) % 7; s++; if (t.etats[j] == VIDE || (t.etats[j] == OCCUPE && t.cles[j] == cle)) break; }
            if (sondages(&t, cle) != s) ecarts++;
        }
    }
    printf("ecarts : %ld (insertions refusees, table pleine : %ld ; etats sans case VIDE : %ld)\n", ecarts, pleine, sansvide);
    initialiser(&t); inserer(&t, 5, -1);
    printf("extremes : reduire(INT_MIN,7) = %d, reduire(INT_MAX,7) = %d ; valeur -1 stockee : chercher = %d, indiscernable de ABSENT\n", reduire(INT_MIN, 7), reduire(INT_MAX, 7), chercher(&t, 5));
    return 0;
}
