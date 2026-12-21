/* Insère cle dans l'arbre *racine.
   On reçoit l'adresse du pointeur (Noeud **) pour pouvoir le modifier
   quand on arrive sur un emplacement vide (NULL). */
bool inserer(Noeud **racine, int cle)
{
    if (*racine == NULL) {
        Noeud *n = malloc(sizeof(Noeud));
        if (n == NULL) {
            return false;               /* plus de mémoire : l'arbre reste intact */
        }
        n->cle = cle;
        n->gauche = NULL;               /* un nouveau nœud est toujours une feuille */
        n->droit = NULL;
        *racine = n;                    /* on accroche le nœud à son parent */
        return true;
    }
    if (cle < (*racine)->cle) {
        return inserer(&(*racine)->gauche, cle);
    }
    if (cle > (*racine)->cle) {
        return inserer(&(*racine)->droit, cle);
    }
    return false;                       /* clé déjà présente : pas de doublon */
}