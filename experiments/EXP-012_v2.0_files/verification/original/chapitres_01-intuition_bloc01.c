void initialiser(File *f);
bool est_vide(File *f);
bool est_pleine(File *f);
bool enfiler(File *f, int v);   /* false si la file est pleine */
bool defiler(File *f);          /* false si la file est vide */
int premier(File *f);           /* précondition : file non vide */
int longueur(File *f);          /* nombre d'éléments */