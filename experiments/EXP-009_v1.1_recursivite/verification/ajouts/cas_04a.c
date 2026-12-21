/* AJOUT ÉVALUATEUR : cas limites ; le programme du site est inclus sans modification, son main est renommé. */
#define main main_du_site
#include "04-fibonacci.c"
#undef main

int main(void)
{
    printf("fib(0)=%d fib(1)=%d fib(2)=%d nb_appels(0)=%d nb_appels(1)=%d nb_appels(5)=%d\n", fibonacci(0), fibonacci(1), fibonacci(2), nb_appels(0), nb_appels(1), nb_appels(5));
    return 0;
}
