#include <stdbool.h>
#include <stdio.h>
#include "hachage.h"

void compter(Table *t, int cle)
{
    int n = chercher(t, cle);
    if (n == ABSENT) {
        inserer(t, cle, 1);       /* première occurrence */
    } else {
        inserer(t, cle, n + 1);   /* clé présente : inserer met à jour sa valeur */
    }
}

int main(void)
{
    Table a;
    initialiser(&a);
    compter(&a, 5);
    printf("%d\n", chercher(&a, 5));                         /* 1 */

    Table b;
    initialiser(&b);
    compter(&b, 5);
    compter(&b, 5);
    compter(&b, 5);
    printf("%d\n", chercher(&b, 5));                         /* 3 */

    Table c;
    initialiser(&c);
    compter(&c, 3);
    compter(&c, 10);                                         /* même case que 3 */
    compter(&c, 3);
    printf("%d %d\n", chercher(&c, 3), chercher(&c, 10));    /* 2 1 */

    Table d;
    initialiser(&d);
    compter(&d, 5);
    printf("%d %d\n", chercher(&d, 5), chercher(&d, 12));    /* 1 -1 : 12 jamais vue */

    Table e;
    initialiser(&e);
    for (int k = 0; k < 7; k++) {
        compter(&e, k);                                      /* remplit les 7 cases */
    }
    compter(&e, 7);                                          /* table pleine : ignorée */
    compter(&e, 0);                                          /* présente : mise à jour */
    printf("%d %d\n", chercher(&e, 7), chercher(&e, 0));     /* -1 2 */
    return 0;
}
