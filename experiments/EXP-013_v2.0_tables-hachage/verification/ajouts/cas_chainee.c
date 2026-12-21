/* AJOUT ÉVALUATEUR : chaînage (ch. 3) contre un ensemble de référence ; suppression en tête, au milieu, en queue, table vide. */
#define main main_ch
#include "03-chainage.c"
#undef main
int main(void)
{
    TableChainee t; bool ref[60] = {false}; long ecarts = 0; int n = 0;
    initialiser_chainee(&t); srand(2);
    printf("table vide : chercher %d, supprimer %d, longueur_max %d\n", chercher_chainee(&t, 3), supprimer_chainee(&t, 3), longueur_max(&t));
    for (long op = 0; op < 100000; op++) {
        int c = rand() % 60;
        if (rand() % 2) { if (inserer_chainee(&t, c) == ref[c]) ecarts++; if (!ref[c]) { ref[c] = true; n++; } }
        else { if (supprimer_chainee(&t, c) != ref[c]) ecarts++; if (ref[c]) { ref[c] = false; n--; } }
        if (t.taille != n) ecarts++;
        for (int k = 0; k < 60; k++) if (chercher_chainee(&t, k) != ref[k]) ecarts++;
    }
    liberer_chainee(&t); liberer_chainee(&t);
    initialiser_chainee(&t); int v[] = {4, 9, 14, 1, 19, 6}; for (int i = 0; i < 6; i++) inserer_chainee(&t, v[i]);
    int comp = 0; for (Maillon *m = t.cases[hacher_chainee(24)]; m != NULL; m = m->suivant) comp++;
    printf("ecarts : %ld ; apres liberation taille 0 ; defi du ch. 3 : %d comparaisons\n", ecarts, comp);
    liberer_chainee(&t);
    return 0;
}
