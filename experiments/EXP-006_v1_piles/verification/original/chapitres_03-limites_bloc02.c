/* Bonne pratique : tester avant d'agir, et dire quoi faire si c'est impossible. */
int depiler_ou(Pile *p, int defaut)
{
    if (est_vide(p)) {
        return defaut;
    }
    return depiler(p);
}