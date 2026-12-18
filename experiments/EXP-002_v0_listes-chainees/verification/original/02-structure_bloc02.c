
struct Point *p = &a;   /* p contient l'adresse de a           */
(*p).x = 10;             /* on « suit » p puis on prend le champ x */
p->x = 10;              /* écriture équivalente, plus lisible    */
    