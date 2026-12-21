/* Affiche n, n-1, ..., 1 : l'affichage a lieu AVANT l'appel, à la descente. */
void descendre(int n)
{
    if (n == 0)
        return;
    printf("%d ", n);
    descendre(n - 1);
}