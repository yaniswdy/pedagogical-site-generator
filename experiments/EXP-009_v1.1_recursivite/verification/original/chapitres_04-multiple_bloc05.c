int nb_appels(int n)
{
    if (n < 2)
        return 1;
    return 1 + nb_appels(n - 1) + nb_appels(n - 2);
}