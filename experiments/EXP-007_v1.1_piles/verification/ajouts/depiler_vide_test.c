/* AJOUT ÉVALUATEUR : depiler sur une pile vide (précondition annoncée par le site). */
#include "pile.h"

int main(void)
{
    Pile p;
    initialiser(&p);
    depiler(&p);
    return 0;
}
