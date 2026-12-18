
#include <stdio.h>

long somme_rec(long n) {
    if (n == 0)
        return 0;
    return somme_rec(n - 1) + n;
}

int main(void) {
    printf("%ld\n", somme_rec(1000));      // OK
    printf("%ld\n", somme_rec(100000000)); // plantage
    return 0;
}
