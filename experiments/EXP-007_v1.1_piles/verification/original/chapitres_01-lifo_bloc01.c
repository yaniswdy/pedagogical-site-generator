void initialiser(Pile *p);
bool est_vide(const Pile *p);
bool est_pleine(const Pile *p);
bool empiler(Pile *p, int v);   /* false si la pile est pleine */
int depiler(Pile *p);           /* précondition : pile non vide */
int sommet(const Pile *p);      /* précondition : pile non vide */