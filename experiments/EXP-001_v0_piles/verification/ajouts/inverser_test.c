/* AJOUT ÉVALUATEUR — test de l'exercice C (05-exercices_bloc03.c), qui « utilise la Pile de la section 3.2 ».
   Le code original est inclus tel quel ; le main de la section 3.2 est renommé pour ne pas entrer en conflit. */
#define main main_section_3_2
#include "../original/03-implementations_bloc01.c"
#undef main
#include "../original/05-exercices_bloc03.c"

int main(void) {
    char a[] = "pile", b[] = "", c[] = "x";
    inverser(a); inverser(b); inverser(c);
    printf("[%s] [%s] [%s]\n", a, b, c);   /* attendu : [elip] [] [x] */
    return 0;
}
