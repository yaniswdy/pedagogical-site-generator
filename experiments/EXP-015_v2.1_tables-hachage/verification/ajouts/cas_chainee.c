/* AJOUT ÉVALUATEUR : chaînage et redimensionnement contre une référence indépendante, clés négatives comprises. */
#include <stdio.h>
#include <stdlib.h>
#include "hachage.h"
int main(void)
{
    TableChainee t; bool ref[60] = {false}; int val[60] = {0}, n = 0; long ecarts = 0, redim = 0;
    if (!tc_creer(&t, 5)) return 1;
    srand(2);
    printf("table vide : chercher %d, supprimer %d, longueur max %d\n", tc_chercher(&t, 3), tc_supprimer(&t, 3), tc_longueur_max(&t));
    for (long op = 0; op < 100000; op++) {
        int k = rand() % 60, c = k - 30, v = rand() % 1000;
        if (op % 997 == 0) { if (!tc_redimensionner(&t, 1 + rand() % 23)) ecarts++; redim++; }
        if (rand() % 2) { if (!tc_inserer(&t, c, v)) ecarts++; if (!ref[k]) n++; ref[k] = true; val[k] = v; }
        else { if (tc_supprimer(&t, c) != ref[k]) ecarts++; if (ref[k]) { ref[k] = false; n--; } }
        int total = 0; for (int i = 0; i < t.taille; i++) for (Maillon *m = t.alveoles[i]; m != NULL; m = m->suivant) { total++; if (reduire(m->cle, t.taille) != i) ecarts++; }
        if (t.nb != n || total != n) ecarts++;
        for (int q = 0; q < 60; q++) if (tc_chercher(&t, q - 30) != (ref[q] ? val[q] : ABSENT)) ecarts++;
    }
    tc_detruire(&t); tc_detruire(&t);
    printf("ecarts : %ld, %ld redimensionnements ; double destruction sans effet, taille %d\n", ecarts, redim, t.taille);
    if (!tc_creer(&t, 5)) return 1;
    int e[] = {15, 4, 10, 9, 20}; for (int i = 0; i < 5; i++) tc_inserer(&t, e[i], 0);
    printf("exercice 1 du ch. 3 :"); for (Maillon *m = t.alveoles[0]; m; m = m->suivant) printf(" %d", m->cle);
    printf(" /"); for (Maillon *m = t.alveoles[4]; m; m = m->suivant) printf(" %d", m->cle);
    printf(" ; plus longue liste %d\n", tc_longueur_max(&t)); tc_detruire(&t);
    return 0;
}
