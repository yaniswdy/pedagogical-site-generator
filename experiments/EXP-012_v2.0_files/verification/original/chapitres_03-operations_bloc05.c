#include <stdio.h>
#include "file.h"

int main(void)
{
    File f;
    initialiser(&f);
    for (int i = 1; i <= 8; i++) {
        enfiler(&f, i * 10);           /* remplit les cases 0 à 7 */
    }
    printf("%d\n", enfiler(&f, 90));   /* 0 : la file est pleine, refus */
    defiler(&f);                       /* 10 sort, la tête passe en 1 */
    defiler(&f);                       /* 20 sort, la tête passe en 2 */
    printf("%d\n", enfiler(&f, 90));   /* 1 : 90 va dans la case 0, libérée */
    printf("%d\n", f.tete);            /* 2 */
    printf("%d\n", f.taille);          /* 7 */
    printf("%d\n", premier(&f));       /* 30 */
    return 0;
}
