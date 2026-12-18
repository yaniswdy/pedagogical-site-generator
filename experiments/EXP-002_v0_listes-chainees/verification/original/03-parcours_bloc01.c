
Maillon *p = l;              /* 1. on part de la tête             */
while (p != NULL) {          /* 2. tant qu'on est sur un maillon  */
    /* traiter p->valeur */
    p = p->suivant;         /* 3. on avance d'un maillon         */
}
      