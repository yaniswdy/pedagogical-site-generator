int compteur_avancer(Compteur *c, int n)
{
    int faits = 0;
    while (faits < n && compteur_incrementer(c)) {
        faits++;
    }
    return faits;
}