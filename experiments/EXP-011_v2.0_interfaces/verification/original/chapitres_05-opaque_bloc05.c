    Compteur *p = compteur_creer(2);
    if (p == NULL) {
        return 1;               /* ajouté : compteur_creer peut échouer */
    }
    Compteur *q = p;
    printf("%d\n", compteur_valeur(q));
    compteur_detruire(p);       /* p et q désignent le même compteur : un seul free */