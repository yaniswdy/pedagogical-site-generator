/* Place v au sommet et renvoie true.
   Si la pile est pleine : renvoie false et ne modifie rien. */
bool pile_empiler(Pile *p, int v);

/* Retire le sommet et renvoie sa valeur.
   Précondition : la pile n'est pas vide. */
int pile_depiler(Pile *p);