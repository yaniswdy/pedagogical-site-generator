
/* Renvoie l'adresse du premier maillon contenant v, ou NULL. */
Maillon *rechercher(Liste l, int v) {
    Maillon *p = l;
    while (p != NULL && p->valeur != v)
        p = p->suivant;
    return p;       /* soit le maillon trouvé, soit NULL (fin atteinte) */
}
    