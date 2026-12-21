#include <stdio.h>
#include "pile.h"

/* Évalue une expression postfixée formée de chiffres (un caractère par
   opérande), des opérateurs + - * et d'espaces. Si l'expression est
   correcte, range sa valeur dans *resultat et renvoie true. */
bool evaluer_postfixe(const char *expr, int *resultat)
{
    Pile p;
    initialiser(&p);
    for (int i = 0; expr[i] != '\0'; i++) {
        char c = expr[i];
        if (c >= '0' && c <= '9') {
            if (!empiler(&p, c - '0')) {
                return false;             /* plus de CAPACITE opérandes en attente */
            }
        } else if (c == '+' || c == '-' || c == '*') {
            if (taille(&p) < 2) {
                return false;             /* opérateur sans ses deux opérandes */
            }
            int droite = depiler(&p);     /* dépilé en premier : l'opérande de DROITE */
            int gauche = depiler(&p);
            int r;
            if (c == '+') {
                r = gauche + droite;
            } else if (c == '-') {
                r = gauche - droite;
            } else {
                r = gauche * droite;
            }
            empiler(&p, r);               /* toujours possible : deux places viennent d'être libérées */
        } else if (c != ' ') {
            return false;                 /* caractère inconnu */
        }
    }
    if (taille(&p) != 1) {
        return false;                     /* il reste des opérandes sans opérateur */
    }
    *resultat = depiler(&p);
    return true;
}

int main(void)
{
    int r;
    if (evaluer_postfixe("5 1 2 + 4 * + 3 -", &r)) {
        printf("%d\n", r);
    }
    if (evaluer_postfixe("7 2 - 3 *", &r)) {
        printf("%d\n", r);
    }
    if (!evaluer_postfixe("1 +", &r)) {
        printf("expression incorrecte\n");
    }
    return 0;
}
