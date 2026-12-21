int deuxieme(Pile *p)
{
    int s = depiler(p);   /* on retire provisoirement le sommet */
    int d = sommet(p);    /* l'élément du dessous est maintenant au sommet */
    empiler(p, s);        /* on remet l'ancien sommet : la pile est inchangée */
    return d;
}