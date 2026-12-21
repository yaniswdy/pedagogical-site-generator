bool empiler(Pile *p, int v)
{
    if (est_pleine(p)) {
        return false;          /* refus : écrire donnees[CAPACITE] sortirait du tableau */
    }
    p->donnees[p->nb] = v;     /* la première case libre a pour indice nb */
    p->nb++;
    return true;
}