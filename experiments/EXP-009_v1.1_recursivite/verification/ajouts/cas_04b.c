/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "04-puissance-rapide.c"
#undef main

int main(void)
{
    printf("pr(2,0)=%d pr(2,1)=%d pr(-2,3)=%d pr(3,5)=%d\n", puissance_rapide(2, 0), puissance_rapide(2, 1), puissance_rapide(-2, 3), puissance_rapide(3, 5));
    return 0;
}
