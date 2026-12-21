/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "01-somme-chiffres.c"
#undef main

int main(void)
{
    printf("somme_chiffres(0)=%d (9)=%d (1000)=%d\n", somme_chiffres(0), somme_chiffres(9), somme_chiffres(1000));
    return 0;
}
