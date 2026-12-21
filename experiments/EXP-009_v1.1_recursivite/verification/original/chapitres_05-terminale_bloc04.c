int somme_iter(int n)
{
    int acc = 0;
    while (n != 0) {
        acc = acc + n;      /* utilise l'ancienne valeur de n */
        n = n - 1;
    }
    return acc;
}