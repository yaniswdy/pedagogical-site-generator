int taille(Noeud *racine)
{
    if (racine == NULL) {
        return 0;
    }
    return 1 + taille(racine->gauche) + taille(racine->droit);
}

int hauteur(Noeud *racine)
{
    if (racine == NULL) {
        return -1;                      /* convention : une feuille a la hauteur 0 */
    }
    int hg = hauteur(racine->gauche);
    int hd = hauteur(racine->droit);
    if (hg > hd) {
        return 1 + hg;
    }
    return 1 + hd;
}