int depiler(Pile *p)
{
    assert(!est_vide(p));      /* précondition : la pile n'est pas vide */
    p->nb--;
    return p->donnees[p->nb];  /* la case n'est pas effacée : elle sera réécrite */
}

int sommet(Pile *p)
{
    assert(!est_vide(p));      /* même précondition que depiler */
    return p->donnees[p->nb - 1];
}