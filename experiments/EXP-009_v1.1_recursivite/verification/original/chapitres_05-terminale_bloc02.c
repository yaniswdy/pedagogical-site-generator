/* Même calcul, écrit avec une boucle : les paramètres deviennent des variables. */
int factorielle_iter(int n)
{
    int acc = 1;
    while (n > 0) {
        acc = n * acc;
        n = n - 1;
    }
    return acc;
}