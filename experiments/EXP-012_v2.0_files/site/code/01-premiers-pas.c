#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);              /* file vide */
    enfiler(&f, 10);              /* 10 entre en premier... */
    enfiler(&f, 20);
    enfiler(&f, 30);              /* ... 30 en dernier */
    printf("%d\n", premier(&f));  /* 10 : le plus ancien */
    defiler(&f);                  /* 10 sort */
    printf("%d\n", premier(&f));  /* 20 */
    enfiler(&f, 40);              /* 40 se place derrière 30 */
    while (!est_vide(&f)) {       /* on vide la file dans l'ordre d'arrivée */
        printf("%d\n", premier(&f));
        defiler(&f);
    }
    return 0;
}
