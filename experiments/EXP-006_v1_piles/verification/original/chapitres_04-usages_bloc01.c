        } else if (c == '+' || c == '-' || c == '*') {
            if (taille(&p) < 2) {
                return false;             /* opérateur sans ses deux opérandes */
            }
            int droite = depiler(&p);     /* dépilé en premier : l'opérande de DROITE */
            int gauche = depiler(&p);
            int r;
            if (c == '+') {
                r = gauche + droite;
            } else if (c == '-') {
                r = gauche - droite;
            } else {
                r = gauche * droite;
            }
            empiler(&p, r);               /* toujours possible : deux places viennent d'être libérées */