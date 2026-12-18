
/* Renvoie un pointeur vers le nœud de clé x, ou NULL s'il n'existe pas. */
Arbre rechercher(Arbre a, int x) {
    if (a == NULL || a->cle == x)     /* arbre vide ou clé trouvée */
        return a;
    if (x < a->cle)
        return rechercher(a->gauche, x);  /* x ne peut être qu'à gauche */
    else
        return rechercher(a->droit, x);   /* x ne peut être qu'à droite */
}
