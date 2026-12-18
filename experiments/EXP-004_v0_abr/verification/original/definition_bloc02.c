
#include <stdio.h>

/* Affiche les clés de a selon le parcours infixe. */
void infixe(Arbre a) {
    if (a == NULL) return;
    infixe(a->gauche);         /* 1. tout le sous-arbre gauche */
    printf("%d ", a->cle);     /* 2. la racine                 */
    infixe(a->droit);          /* 3. tout le sous-arbre droit  */
}

/* Pour le préfixe (resp. postfixe), on déplace le printf
   avant (resp. après) les deux appels récursifs. */
