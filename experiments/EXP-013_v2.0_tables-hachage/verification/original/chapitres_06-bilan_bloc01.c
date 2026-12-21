bool inserer_dyn(TableDyn *t, int cle)
{
    if (cle < 0 || chercher_dyn(t, cle)) {
        return false;
    }
    /* La charge après insertion dépasserait-elle 3/4 ?
       (taille + 1) / capacite > 3 / 4, calculé en entiers. */
    if (4 * (t->taille + 1) > 3 * t->capacite && !agrandir(t)) {
        return false;
    }
    placer(t, cle);
    return true;
}