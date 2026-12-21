#include <stdio.h>
#include "compteur.h"
int f(void) { Compteur *p = compteur_creer(2); Compteur *q = p; printf("%d\n", compteur_valeur(q)); compteur_detruire(p); return 0; }
