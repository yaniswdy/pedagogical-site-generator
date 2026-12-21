#include <stdio.h>
#include "pile.h"

/* Vérifie que les parenthèses, crochets et accolades de s sont bien
   imbriqués ; les autres caractères sont ignorés. La profondeur
   d'imbrication est limitée à CAPACITE : au-delà, la fonction répond false. */
bool bien_parenthesee(const char *s)
{
    Pile p;
    initialiser(&p);
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            if (!empiler(&p, c)) {        /* on empile le code du caractère ouvrant */
                return false;
            }
        } else if (c == ')' || c == ']' || c == '}') {
            if (est_vide(&p)) {
                return false;             /* fermante sans ouvrante */
            }
            int o = depiler(&p);
            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) {
                return false;             /* la fermante ne correspond pas à la dernière ouvrante */
            }
        }
    }
    return est_vide(&p);                  /* une ouvrante restée seule : incorrect */
}

int main(void)
{
    printf("%d\n", bien_parenthesee("{a[i] + (b * c)}"));
    printf("%d\n", bien_parenthesee("(]"));
    printf("%d\n", bien_parenthesee("(()"));
    printf("%d\n", bien_parenthesee("())"));
    printf("%d\n", bien_parenthesee(""));
    return 0;
}
