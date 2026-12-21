void vider_c(Cellule **pile)
{
    while (!est_vide_c(*pile)) {
        depiler_c(pile);        /* chaque appel libère une cellule */
    }
}