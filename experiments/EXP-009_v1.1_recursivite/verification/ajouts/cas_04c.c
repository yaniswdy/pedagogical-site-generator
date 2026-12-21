/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "04-hanoi.c"
#undef main

int main(void)
{
    hanoi(1, 1, 3, 2);
    printf("--\n");
    hanoi(0, 1, 3, 2);
    printf("fin hanoi(0)\n");
    return 0;
}
