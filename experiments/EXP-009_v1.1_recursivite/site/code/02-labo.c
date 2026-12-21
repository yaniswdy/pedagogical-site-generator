#include <stdio.h>

int factorielle(int n)
{
    if (n == 0)
        return 1;
    return n * factorielle(n - 1);
}

int fibonacci(int n)
{
    if (n < 2)
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main(void)
{
    return 0;
}
