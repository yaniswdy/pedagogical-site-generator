#include <stdio.h>
#include "pile.h"

/* Évalue une expression postfixée faite de chiffres (0 à 9) et des opérateurs + - *,
   séparés par des espaces. Précondition : l'expression est correcte et ne garde
   jamais plus de CAPACITE valeurs en attente. */
int evaluer_postfixe(const char *expr)
{
    Pile p;
    initialiser(&p);
    for (int i = 0; expr[i] != '\0'; i++) {
        char c = expr[i];
        if (c >= '0' && c <= '9') {
            empiler(&p, c - '0');            /* un nombre attend son opérateur */
        } else if (c == '+' || c == '-' || c == '*') {
            int droite = depiler(&p);        /* dépilé en premier : l'opérande de DROITE */
            int gauche = depiler(&p);
            if (c == '+') {
                empiler(&p, gauche + droite);
            } else if (c == '-') {
                empiler(&p, gauche - droite);
            } else {
                empiler(&p, gauche * droite);
            }
        }
    }
    return depiler(&p);                      /* il reste exactement une valeur : le résultat */
}

int main(void)
{
    printf("%d\n", evaluer_postfixe("8 2 - 3 *"));
    printf("%d\n", evaluer_postfixe("5 1 2 + 4 * + 3 -"));
    return 0;
}
