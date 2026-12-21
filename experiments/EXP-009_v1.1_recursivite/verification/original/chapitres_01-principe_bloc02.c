int somme_chiffres(int n)
{
    if (n < 10)                               /* un seul chiffre : c'est la somme */
        return n;
    return n % 10 + somme_chiffres(n / 10);   /* dernier chiffre + somme des autres */
}