bool chercher(Table *t, int cle)
{
    if (cle < 0) {
        return false;               /* clé invalide : jamais rangée */
    }
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            return true;
        }
        if (t->cles[i] == VIDE) {
            return false;           /* la clé aurait été rangée ici */
        }
        /* case occupée par une autre clé, ou SUPPRIME : on continue */
    }
    return false;                   /* tour complet sans la trouver */
}