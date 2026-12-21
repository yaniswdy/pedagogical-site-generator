/* AJOUT ÉVALUATEUR : hachage.c et corrections des défis 5 et 6 comparés à un ensemble de référence indépendant,
   sur 200 000 opérations pseudo-aléatoires, avec contrôle de l'invariant de sondage. */
#define main main_d5
#include "05-defi.c"
#undef main
#define main main_d6
#include "06-defi.c"
#undef main
#include <stdlib.h>
int main(void)
{
    Table t; bool ref[40] = {false}; long ecarts = 0, pleine = 0, sansvide = 0; int n = 0;
    srand(1); initialiser(&t);
    for (long op = 0; op < 200000; op++) {
        int c = rand() % 40, quoi = rand() % 5;
        if (op % 50 == 0) { initialiser(&t); for (int i = 0; i < 40; i++) ref[i] = false; n = 0; }
        if (quoi < 3) { bool att = !ref[c] && n < CAPACITE; if (n == CAPACITE) pleine++; if (inserer(&t, c) != att) ecarts++; if (att) { ref[c] = true; n++; } }
        else { bool att = ref[c]; if (supprimer(&t, c) != att) ecarts++; if (att) { ref[c] = false; n--; } }
        if (t.taille != n) ecarts++;
        int vides = 0; for (int i = 0; i < CAPACITE; i++) vides += t.cles[i] == VIDE;
        if (!vides) sansvide++;
        for (int k = 0; k < 40; k++) {
            if (chercher(&t, k) != ref[k] || est_present(&t, k) != ref[k]) ecarts++;
            int s = 0; while (s < CAPACITE) { int v = t.cles[(k % 7 + s) % 7]; s++; if (v == k || v == VIDE) break; }
            if (nombre_sondages(&t, k) != s) ecarts++;
        }
    }
    printf("ecarts : %ld (tables pleines rencontrees %ld fois, sans case VIDE %ld fois)\n", ecarts, pleine, sansvide);
    initialiser(&t);
    printf("cle negative : inserer %d, chercher %d, supprimer %d ; cle 0 : %d %d\n", inserer(&t, -1), chercher(&t, -1), supprimer(&t, -2), inserer(&t, 0), chercher(&t, 0));
    return 0;
}
