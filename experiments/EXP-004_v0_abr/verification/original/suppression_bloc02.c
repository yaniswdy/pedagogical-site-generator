
/* Supprime la clé x de l'ABR a et renvoie la nouvelle racine.
   Utilisation : a = supprimer(a, x); */
Arbre supprimer(Arbre a, int x) {
    if (a == NULL)
        return NULL;                          /* x absente */
    if (x < a->cle) {
        a->gauche = supprimer(a->gauche, x);
    } else if (x > a->cle) {
        a->droit = supprimer(a->droit, x);
    } else if (a->gauche == NULL) {           /* cas 1 ou 2 : pas de fils gauche */
        Arbre d = a->droit;
        free(a);                              /* on libère le nœud supprimé */
        return d;                             /* son fils droit prend sa place */
    } else if (a->droit == NULL) {            /* cas 2 : pas de fils droit */
        Arbre g = a->gauche;
        free(a);
        return g;
    } else {                                  /* cas 3 : deux fils */
        Arbre s = minimum(a->droit);          /* successeur */
        a->cle = s->cle;                      /* copie de sa clé */
        a->droit = supprimer(a->droit, s->cle); /* suppression (cas 1 ou 2) */
    }
    return a;
}
