#include <stdio.h>
#include "hachage.h"

int main(void)
{
    const char *mots[] = { "ab", "ba", "abc" };
    for (int i = 0; i < 3; i++) {
        printf("%s : somme %d, polynome %d\n",
               mots[i], hacher_somme(mots[i], 11), hacher_polynome(mots[i], 11));
    }
    return 0;
}
