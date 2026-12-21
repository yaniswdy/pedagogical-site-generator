#include <stdio.h>

int main(void)
{
    /* En C, le reste a le signe du dividende (la clé) */
    printf("%d\n", 10 % 7);
    printf("%d\n", -10 % 7);
    printf("%d\n", 10 % -7);
    int r = -10 % 7;
    if (r < 0) {
        r += 7;      /* on ramène le reste entre 0 et 6 */
    }
    printf("%d\n", r);
    return 0;
}
