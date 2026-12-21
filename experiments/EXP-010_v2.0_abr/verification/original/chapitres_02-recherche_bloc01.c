Noeud *rechercher(Noeud *racine, int cle)
{
    while (racine != NULL && racine->cle != cle) {
        if (cle < racine->cle) {
            racine = racine->gauche;
        } else {
            racine = racine->droit;
        }
    }
    return racine;                      /* le nœud trouvé, ou NULL */
}

bool contient(Noeud *racine, int cle)
{
    return rechercher(racine, cle) != NULL;
}