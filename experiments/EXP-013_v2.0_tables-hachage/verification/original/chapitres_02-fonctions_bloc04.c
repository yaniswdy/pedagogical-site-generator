#include <stdio.h>

int indice(int cle, int m)
{
    int r = cle % m;
    if (r < 0) {
        r += m;
    }
    return r;
}