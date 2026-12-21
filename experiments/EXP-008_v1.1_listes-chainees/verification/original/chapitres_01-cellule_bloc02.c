    d->suivant = a->suivant;    /* 1. d pointe vers b (lu dans a) */
    a->suivant = d;             /* 2. a pointe désormais vers d */