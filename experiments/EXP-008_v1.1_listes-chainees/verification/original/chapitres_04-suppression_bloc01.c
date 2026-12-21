bool supprimer_tete(Cellule **liste)
{
    if (*liste == NULL) {
        return false;           /* rien à supprimer */
    }
    Cellule *ancienne = *liste;
    *liste = ancienne->suivant; /* lire suivant AVANT de libérer */
    free(ancienne);
    return true;
}