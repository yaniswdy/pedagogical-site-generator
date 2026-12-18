
Maillon *milieu(Liste l) {
    Maillon *lent = l, *rapide = l;
    while (rapide != NULL && rapide->suivant != NULL) {
        lent = lent->suivant;                /* avance de 1 */
        rapide = rapide->suivant->suivant;   /* avance de 2 */
    }
    return lent;                              /* NULL si la liste est vide */
}
        