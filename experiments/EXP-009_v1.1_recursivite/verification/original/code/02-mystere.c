#include <stdio.h>

void mystere(int n)
{
    if (n == 0) {
        printf("0");
        return;
    }
    printf("%d", n);
    mystere(n - 1);
    printf("%d", n);
}

int main(void)
{
    mystere(3);
    printf("\n");
    return 0;
}
