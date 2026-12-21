int somme(Noeud *a)
{
    if (a == NULL) {
        return 0;               /* arbre vide : somme nulle */
    }
    return a->cle + somme(a->gauche) + somme(a->droit);
}