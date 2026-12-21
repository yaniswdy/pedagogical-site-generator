/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "03-pgcd-test.c"
#undef main

int main(void)
{
    printf("pgcd(5,0)=%d pgcd(0,5)=%d pgcd(1,1)=%d pgcd(12,18)=%d\n", pgcd(5, 0), pgcd(0, 5), pgcd(1, 1), pgcd(12, 18));
    return 0;
}
