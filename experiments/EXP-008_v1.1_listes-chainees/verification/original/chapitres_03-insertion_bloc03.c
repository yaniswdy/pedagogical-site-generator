bool inserer_queue(Cellule **liste, int v)
{
    Cellule *c = creer_cellule(v);
    if (c == NULL) {
        return false;
    }
    if (*liste == NULL) {       /* liste vide : la nouvelle cellule est aussi la tête */
        *liste = c;
        return true;
    }
    Cellule *p = *liste;
    while (p->suivant != NULL) { /* on s'arrête SUR la dernière cellule */
        p = p->suivant;
    }
    p->suivant = c;
    return true;
}