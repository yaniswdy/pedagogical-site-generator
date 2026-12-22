#include <stdio.h>
#include "abr.h"

int main(void)
{
    Noeud *racine = NULL;          /* l'arbre vide */
    inserer(&racine, 8);
    inserer(&racine, 3);
    inserer(&racine, 10);
    inserer(&racine, 1);
    inserer(&racine, 6);
    inserer(&racine, 14);
    printf("%d\n", rechercher(racine, 6));   /* 8, puis 3, puis 6 : trouvé */
    printf("%d\n", rechercher(racine, 7));   /* 8, 3, 6, puis NULL : absent */
    printf("%d\n", minimum(racine));         /* toujours à gauche : 1 */
    liberer_arbre(&racine);
    return 0;
}
