bool inserer(Table *t, int cle)
{
    if (cle < 0) {
        return false;               /* VIDE et SUPPRIME sont négatifs */
    }
    int libre = -1;                 /* première case réutilisable vue */
    int depart = hacher(cle);
    for (int k = 0; k < CAPACITE; k++) {
        int i = (depart + k) % CAPACITE;
        if (t->cles[i] == cle) {
            return false;           /* déjà présente : pas de doublon */
        }
        if (t->cles[i] == SUPPRIME && libre == -1) {
            libre = i;              /* réutilisable, mais la clé peut être plus loin */
        }
        if (t->cles[i] == VIDE) {
            if (libre == -1) {
                libre = i;
            }
            break;                  /* la clé ne peut pas être plus loin */
        }
    }
    if (libre == -1) {
        return false;               /* table pleine */
    }
    t->cles[libre] = cle;
    t->taille++;
    return true;
}