
/* Supprime la première occurrence de v. Renvoie true si elle a été trouvée. */
bool supprimer_valeur(Liste *pl, int v) {
    if (*pl == NULL) return false;                     /* liste vide          */
    if ((*pl)->valeur == v)                           /* v est en tête :     */
        return supprimer_tete(pl, NULL);               /* la tête change      */
    Maillon *prec = *pl;
    while (prec->suivant != NULL && prec->suivant->valeur != v)
        prec = prec->suivant;
    if (prec->suivant == NULL) return false;          /* v absent            */
    Maillon *a_suppr = prec->suivant;
    prec->suivant = a_suppr->suivant;                /* court-circuit       */
    free(a_suppr);
    return true;
}
    