bool pile_depiler_sur(Pile *p, int *resultat)
{
    if (pile_est_vide(p)) {
        return false;
    }
    *resultat = pile_depiler(p);    /* ici la précondition de pile_depiler est vraie */
    return true;
}