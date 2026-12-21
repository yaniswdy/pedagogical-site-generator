/* Déplace les éléments de source vers destination, un par un.
   L'ordre s'inverse : le sommet de source arrive le premier.
   S'arrête quand source est vide ou destination pleine.
   Renvoie le nombre d'éléments déplacés. */
int transferer(Pile *source, Pile *destination)
{
    int n = 0;
    while (!pile_est_vide(source) && !pile_est_pleine(destination)) {
        pile_empiler(destination, pile_depiler(source));
        n++;
    }
    return n;
}