/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "03-puissance.c"
#undef main

int main(void)
{
    printf("puissance(0,0)=%d (5,0)=%d (-1,3)=%d\n", puissance(0, 0), puissance(5, 0), puissance(-1, 3));
    return 0;
}
