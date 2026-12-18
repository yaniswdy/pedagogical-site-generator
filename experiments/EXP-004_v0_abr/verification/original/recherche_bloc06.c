
/* Précondition : a != NULL */
Arbre minimum(Arbre a) {
    while (a->gauche != NULL)
        a = a->gauche;
    return a;
}

/* Précondition : a != NULL */
Arbre maximum(Arbre a) {
    while (a->droit != NULL)
        a = a->droit;
    return a;
}
