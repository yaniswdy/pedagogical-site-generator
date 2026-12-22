#include <stdio.h>

int indice(int cle, int taille)
{
    int r = cle % taille;     /* entre -(taille - 1) et taille - 1 */
    if (r < 0) {
        r = r + taille;       /* on ramène un reste négatif entre 1 et taille - 1 */
    }
    return r;
}

int main(void)
{
    printf("%d\n", indice(23, 7));    /* cas courant */
    printf("%d\n", indice(-3, 7));    /* clé négative */
    printf("%d\n", indice(14, 7));    /* multiple positif : reste nul */
    printf("%d\n", indice(-14, 7));   /* multiple négatif : reste nul, ne pas ajouter taille */
    return 0;
}
