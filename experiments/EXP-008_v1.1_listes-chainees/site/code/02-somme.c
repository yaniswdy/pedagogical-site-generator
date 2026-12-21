#include "liste.h"

int somme(Cellule *liste)
{
    int s = 0;
    Cellule *p = liste;
    while (p != NULL) {
        s += p->valeur;
        p = p->suivant;
    }
    return s;
}

int main(void)
{
    Cellule *vide = NULL;
    printf("%d\n", somme(vide));

    Cellule *liste = NULL;
    inserer_tete(&liste, 7);
    inserer_tete(&liste, -2);
    inserer_tete(&liste, 4);
    printf("%d\n", somme(liste));
    liberer(&liste);

    Cellule *seule = NULL;
    inserer_tete(&seule, 5);
    printf("%d\n", somme(seule));
    liberer(&seule);
    return 0;
}
