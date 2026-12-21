/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "05-inverser-test.c"
#undef main

int main(void)
{
    printf("inverser(0,0)=%d (100,0)=%d (5,0)=%d\n", inverser(0, 0), inverser(100, 0), inverser(5, 0));
    return 0;
}
