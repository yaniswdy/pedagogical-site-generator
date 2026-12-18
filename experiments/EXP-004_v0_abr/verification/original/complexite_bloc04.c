
/* y doit avoir un fils gauche. Renvoie la nouvelle racine. */
Arbre rotation_droite(Arbre y) {
    Arbre x = y->gauche;
    y->gauche = x->droit;   /* le sous-arbre B passe sous y */
    x->droit = y;           /* y devient le fils droit de x */
    return x;
}

/* x doit avoir un fils droit. Renvoie la nouvelle racine. */
Arbre rotation_gauche(Arbre x) {
    Arbre y = x->droit;
    x->droit = y->gauche;
    y->gauche = x;
    return y;
}
