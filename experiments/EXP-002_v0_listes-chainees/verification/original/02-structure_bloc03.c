
#include <stdlib.h>

int *q = malloc(sizeof(int));  /* réserve la place d'un int dans le tas  */
if (q == NULL) { /* plus de mémoire : il faut gérer l'erreur */ }
*q = 42;
free(q);                       /* rend la mémoire                         */
q = NULL;                      /* bonne habitude : q ne pointe plus nulle part */
    