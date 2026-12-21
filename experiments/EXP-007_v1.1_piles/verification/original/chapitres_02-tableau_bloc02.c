void initialiser(Pile *p)
{
    p->taille = 0;              /* le contenu de donnees n'a pas d'importance */
}

bool est_vide(const Pile *p)
{
    return p->taille == 0;
}

bool est_pleine(const Pile *p)
{
    return p->taille == CAPACITE;
}