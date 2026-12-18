
int somme(Liste l) {
    int s = 0;                                   /* accumulateur          */
    for (Maillon *p = l; p != NULL; p = p->suivant)
        s += p->valeur;                         /* on ajoute chaque valeur */
    return s;                                    /* liste vide : 0        */
}
        