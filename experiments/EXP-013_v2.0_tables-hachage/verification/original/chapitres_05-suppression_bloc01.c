bool supprimer(Table *t, int cle)
{
    if (cle < 0) {
        return false;
    }
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            t->cles[i] = SUPPRIME;  /* pas VIDE : le sondage doit pouvoir franchir la case */
            t->taille--;
            return true;
        }
        if (t->cles[i] == VIDE) {
            return false;
        }
    }
    return false;
}