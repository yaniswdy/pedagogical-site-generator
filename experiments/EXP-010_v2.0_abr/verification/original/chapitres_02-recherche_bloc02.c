/* Le minimum est le nœud le plus à gauche. */
int minimum(Noeud *racine)
{
    while (racine->gauche != NULL) {
        racine = racine->gauche;
    }
    return racine->cle;
}