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