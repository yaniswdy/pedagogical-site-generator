/* AJOUT ÉVALUATEUR : trois réponses fausses acceptées par les défis des ch. 1 et 3, avec une entrée qui les met en défaut. */
#include <stdio.h>
#include "hachage.h"
static int a(int cle, int taille) { return (cle + taille) % taille; }
static int b(int cle, int taille) { (void)taille; int r = cle % 7; if (r < 0) { r = r + 7; } return r; }
static int triee(Maillon *tete, int cle) { Maillon *m = tete; while (m != NULL && m->cle <= cle) { if (m->cle == cle) { return m->valeur; } m = m->suivant; } return ABSENT; }
int main(void)
{
    printf("ch. 1, (cle + taille) %% taille : indice(-8, 7) = %d (attendu %d)\n", a(-8, 7), reduire(-8, 7));
    printf("ch. 1, 7 au lieu de taille : indice(12, 5) = %d (attendu %d)\n", b(12, 5), reduire(12, 5));
    Maillon m3 = {12, 120, NULL}, m2 = {7, 70, &m3}, m1 = {22, 220, &m2};
    printf("ch. 3, liste supposee triee : cle 7 dans 22 -> 7 -> 12 = %d (attendu 70)\n", triee(&m1, 7));
    return 0;
}
