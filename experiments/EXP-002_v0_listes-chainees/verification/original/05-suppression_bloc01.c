
/* Supprime la tête et renvoie sa valeur dans *v (si v != NULL).
   Renvoie false si la liste était vide. */
bool supprimer_tete(Liste *pl, int *v) {
    if (*pl == NULL) return false;      /* rien à supprimer          */
    Maillon *a_suppr = *pl;
    if (v != NULL) *v = a_suppr->valeur;
    *pl = a_suppr->suivant;            /* on raccroche AVANT de libérer */
    free(a_suppr);
    return true;
}
    