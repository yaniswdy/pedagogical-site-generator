int puissance_rapide(int x, int n)
{
    int moitie;
    if (n == 0)
        return 1;
    moitie = puissance_rapide(x, n / 2);   /* UN seul appel, dont on réutilise le résultat */
    if (n % 2 == 0)
        return moitie * moitie;
    return x * moitie * moitie;
}