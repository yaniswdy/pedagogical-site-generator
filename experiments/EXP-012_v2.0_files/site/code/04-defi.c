#include <stdio.h>
#include "file.h"

int somme(File *f)
{
    int s = 0;
    int n = longueur(f);           /* la longueur ne change pas pendant la rotation */
    for (int i = 0; i < n; i++) {
        int v = premier(f);
        s += v;
        defiler(f);
        enfiler(f, v);             /* v repasse en queue : la file tourne d'un cran */
    }
    return s;                      /* après n crans, chaque élément a retrouvé sa place */
}

int main(void)
{
    File f;
    int s;
    int n;
    int p;

    /* cas 1 : 3 5 9 */
    initialiser(&f);
    enfiler(&f, 3);
    enfiler(&f, 5);
    enfiler(&f, 9);
    s = somme(&f);
    n = longueur(&f);
    p = premier(&f);
    printf("%d %d %d\n", s, n, p);     /* 17 3 3 */

    /* cas 2 : file vide */
    initialiser(&f);
    s = somme(&f);
    n = longueur(&f);
    printf("%d %d\n", s, n);           /* 0 0 */

    /* cas 3 : 7 8 9, rangés dans les cases 6, 7 et 0 */
    initialiser(&f);
    for (int i = 1; i <= 8; i++) {
        enfiler(&f, i);
    }
    for (int i = 0; i < 6; i++) {
        defiler(&f);
    }
    enfiler(&f, 9);
    s = somme(&f);
    n = longueur(&f);
    p = premier(&f);
    printf("%d %d %d\n", s, n, p);     /* 24 3 7 */
    return 0;
}
