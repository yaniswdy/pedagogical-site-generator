#include <stdio.h>

/* Déplace n disques du piquet depart au piquet arrivee, en s'aidant du
   troisième piquet. Affiche chaque déplacement : il y en a 2^n - 1. */
void hanoi(int n, int depart, int arrivee, int intermediaire)
{
    if (n == 0)                                    /* rien à déplacer */
        return;
    hanoi(n - 1, depart, intermediaire, arrivee);  /* dégager les n-1 disques du dessus */
    printf("disque %d : %d -> %d\n", n, depart, arrivee);
    hanoi(n - 1, intermediaire, arrivee, depart);  /* les reposer sur le grand disque */
}

int main(void)
{
    hanoi(3, 1, 3, 2);
    return 0;
}
