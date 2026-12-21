#include <stdbool.h>
#include <stdio.h>
#include "pile.h"

/* Renvoie le symbole ouvrant associé au fermant c, ou 0 si c n'est pas un fermant. */
static char ouvrant_de(char c)
{
    if (c == ')') {
        return '(';
    }
    if (c == ']') {
        return '[';
    }
    if (c == '}') {
        return '{';
    }
    return 0;
}

bool bien_parenthesee(const char *texte)
{
    Cellule *pile = NULL;                    /* les ouvrants encore en attente */
    for (int i = 0; texte[i] != '\0'; i++) {
        char c = texte[i];
        if (c == '(' || c == '[' || c == '{') {
            if (!empiler_c(&pile, c)) {      /* plus de mémoire : on ne peut pas conclure, */
                vider_c(&pile);              /* on renvoie false par prudence */
                return false;
            }
        } else if (ouvrant_de(c) != 0) {
            /* un fermant doit refermer exactement le dernier ouvrant en attente */
            if (est_vide_c(pile) || depiler_c(&pile) != ouvrant_de(c)) {
                vider_c(&pile);              /* ne pas oublier de libérer avant de sortir */
                return false;
            }
        }                                    /* les autres caractères sont ignorés */
    }
    bool equilibre = est_vide_c(pile);       /* reste-t-il des ouvrants jamais fermés ? */
    vider_c(&pile);
    return equilibre;
}

int main(void)
{
    const char *essais[] = { "", "(a[b]{c})", "(]", "((", "())", "{[()()]}" };
    for (int i = 0; i < 6; i++) {
        printf("\"%s\" : %d\n", essais[i], bien_parenthesee(essais[i]));
    }
    return 0;
}
