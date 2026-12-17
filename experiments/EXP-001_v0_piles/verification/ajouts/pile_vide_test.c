/* AJOUT ÉVALUATEUR — cas limites C : dépiler une pile vide (attendu : message + arrêt EXIT_FAILURE),
   puis débordement de la pile fixe (CAPACITE + 1 empilements). Choix du test par argv[1]. */
#define main main_original
#include "../original/03-implementations_bloc01.c"
#undef main
#include <string.h>
int main(int argc, char **argv) {
    Pile p;
    pile_init(&p);
    if (argc > 1 && strcmp(argv[1], "debordement") == 0)
        for (int i = 0; i <= CAPACITE; i++) empiler(&p, i);
    else
        depiler(&p);
    puts("ne doit pas être atteint");
    return 0;
}
