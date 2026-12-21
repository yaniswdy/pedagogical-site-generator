bool empiler(Pile *p, int v)
{
    if (est_pleine(p)) {
        return false;           /* aucune case libre : la pile est inchangée */
    }
    p->donnees[p->taille] = v;  /* première case libre, juste au-dessus du sommet */
    p->taille++;
    return true;
}