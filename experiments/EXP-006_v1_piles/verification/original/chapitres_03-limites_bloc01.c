/* NE PAS FAIRE : aucune vérification de capacité. */
void empiler_sans_test(Pile *p, int v)
{
    p->donnees[p->nb] = v;    /* si nb == CAPACITE : écriture hors du tableau */
    p->nb++;
}

/* NE PAS FAIRE : aucune vérification de pile vide. */
int depiler_sans_test(Pile *p)
{
    p->nb--;                  /* si nb valait 0, il vaut maintenant -1 */
    return p->donnees[p->nb]; /* lecture de donnees[-1] : comportement indéfini */
}