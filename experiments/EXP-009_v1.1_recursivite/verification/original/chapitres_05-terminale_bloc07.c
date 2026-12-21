#include <stdio.h>

int inverser(int n, int acc)
{
    if (n == 0)
        return acc;
    return inverser(n / 10, acc * 10 + n % 10);
}