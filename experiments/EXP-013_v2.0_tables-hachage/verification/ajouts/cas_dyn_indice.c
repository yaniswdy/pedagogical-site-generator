/* AJOUT ÉVALUATEUR : table dynamique (ch. 6), indice (ch. 2), exercice du ch. 6, affirmation « chaque multiple de 10 ». */
#define main main_re
#include "06-redim.c"
#undef main
#define main main_in
#include "02-defi.c"
#undef main
#include <limits.h>
int main(void)
{
    long ecarts = 0;
    for (int m = 1; m < 50; m++) for (int c = -500; c < 500; c++) { int r = indice(c, m); if (r < 0 || r >= m || (c - r) % m) ecarts++; }
    printf("indice : %ld ecarts ; INT_MIN mod 7 -> %d\n", ecarts, indice(INT_MIN, 7));
    int utiles100 = 0, utiles101 = 0; bool a[101] = {false}, b[101] = {false};
    for (int k = 10; k < 100000; k += 10) { if (!a[k % 100]) { a[k % 100] = true; utiles100++; } if (!b[k % 101]) { b[k % 101] = true; utiles101++; } }
    printf("multiples de 10 : %d cases sur 100, %d sur 101\n", utiles100, utiles101);
    TableDyn t; printf("init %d\n", creer_dyn(&t, 5));
    ecarts = 0; for (int i = 0; i < 20000; i++) { if (!inserer_dyn(&t, i * 37)) ecarts++; if (inserer_dyn(&t, i * 37)) ecarts++; if (4 * t.taille > 3 * t.capacite) ecarts++; }
    for (int i = 0; i < 20000 * 37; i++) if (chercher_dyn(&t, i) != (i % 37 == 0)) ecarts++;
    printf("dynamique : %ld ecarts, taille %d, capacite %d, negatif %d\n", ecarts, t.taille, t.capacite, inserer_dyn(&t, -1));
    detruire_dyn(&t);
    return 0;
}
