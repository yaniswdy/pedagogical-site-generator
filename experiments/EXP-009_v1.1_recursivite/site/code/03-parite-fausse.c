#include <stdbool.h>
#include <stdio.h>

/* VERSION FAUSSE : pour n impair, n - 2 saute par-dessus 0 (1, -1, -3...)
   et le cas de base n'est jamais atteint. */
bool est_pair(int n)
{
    if (n == 0)
        return true;
    return est_pair(n - 2);
}

int main(void)
{
    printf("%d\n", est_pair(4));    /* 4, 2, 0 : se termine et affiche 1 */
    /* est_pair(3) ne se terminerait pas : 3, 1, -1, -3... */
    return 0;
}
