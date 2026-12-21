/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "05-terminale.c"
#undef main

int main(void)
{
    printf("fact_acc(0,1)=%d fact_iter(0)=%d fact_iter(1)=%d fact_iter(10)=%d\n", factorielle_acc(0, 1), factorielle_iter(0), factorielle_iter(1), factorielle_iter(10));
    return 0;
}
