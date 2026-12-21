void copier(Pile *src, Pile *dst)
{
    Pile aux;
    initialiser(&aux);
    while (!est_vide(src)) {          /* 1. src vers aux : l'ordre s'inverse */
        empiler(&aux, depiler(src));
    }
    while (!est_vide(&aux)) {         /* 2. aux vers src ET dst : l'ordre est rétabli */
        int v = depiler(&aux);
        empiler(src, v);
        empiler(dst, v);
    }
}