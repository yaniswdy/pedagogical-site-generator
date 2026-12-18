
/* Insère v pour qu'il occupe la position pos (0 = tête).
   Renvoie false si pos est invalide (pos < 0 ou pos > longueur). */
bool inserer_position(Liste *pl, int pos, int v) {
    if (pos < 0) return false;
    if (pos == 0) {                   /* cas particulier : la tête change */
        ajouter_tete(pl, v);
        return true;
    }
    Maillon *p = *pl;
    for (int i = 0; i < pos - 1 && p != NULL; i++)   /* p -> maillon pos-1 */
        p = p->suivant;
    if (p == NULL) return false;      /* la liste est trop courte */
    Maillon *m = creer_maillon(v);
    m->suivant = p->suivant;        /* 1) le nouveau pointe vers la suite */
    p->suivant = m;                 /* 2) le précédent pointe vers lui    */
    return true;
}
    