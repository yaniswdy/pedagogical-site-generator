bool supprimer(Cellule **liste, int v)
{
    if (*liste == NULL) {
        return false;
    }
    if ((*liste)->valeur == v) { /* la tête change : cas à part */
        return supprimer_tete(liste);
    }
    Cellule *prec = *liste;     /* on cherche la cellule qui PRÉCÈDE celle à retirer */
    while (prec->suivant != NULL && prec->suivant->valeur != v) {
        prec = prec->suivant;
    }
    if (prec->suivant == NULL) {
        return false;           /* v absente */
    }
    Cellule *cible = prec->suivant;
    prec->suivant = cible->suivant; /* on contourne la cellule */
    free(cible);
    return true;
}