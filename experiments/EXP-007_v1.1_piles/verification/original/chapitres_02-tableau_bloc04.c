int depiler(Pile *p)
{
    assert(!est_vide(p));       /* dépiler une pile vide est une erreur du programme */
    p->taille--;                /* l'ancien sommet sort de la pile... */
    return p->donnees[p->taille];  /* ...mais sa valeur est encore dans la case */
}

int sommet(const Pile *p)
{
    assert(!est_vide(p));
    return p->donnees[p->taille - 1];
}