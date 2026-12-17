
#include <string.h>

/* Utilise la Pile d'entiers de la section 3.2 : un char tient dans un int.
   Précondition : strlen(s) <= CAPACITE, sinon empiler provoque un débordement. */
void inverser(char *s) {
    Pile p;
    pile_init(&p);
    for (int i = 0; s[i] != '\0'; i++)
        empiler(&p, s[i]);
    for (int i = 0; !pile_est_vide(&p); i++)
        s[i] = (char) depiler(&p);   /* le '\0' final n'a pas bougé */
}
