void initialiser(Pile *p)
{
    p->nb = 0; /* inutile d'effacer donnees : seules les nb premières cases comptent */
}

bool est_vide(Pile *p)
{
    return p->nb == 0;
}

bool est_pleine(Pile *p)
{
    return p->nb == CAPACITE;
}

int taille(Pile *p)
{
    return p->nb;
}