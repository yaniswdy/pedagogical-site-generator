#include <stdio.h>
#include "hachage.h"

int main(void)
{
    printf("%d\n", hacher(23));   /* 23 = 3 * 7 + 2 : case 2 */
    printf("%d\n", hacher(30));   /* 30 = 4 * 7 + 2 : case 2 aussi, collision avec 23 */
    printf("%d\n", hacher(7));    /* multiple de 7 : case 0 */
    printf("%d\n", hacher(-3));   /* -3 % 7 vaut -3 en C ; reduire le ramène à 4 */
    return 0;
}
