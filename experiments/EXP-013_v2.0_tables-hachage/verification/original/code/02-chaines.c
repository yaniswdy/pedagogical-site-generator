#include <stddef.h>
#include <stdio.h>

/* Somme des codes des caractères : simple, mais deux anagrammes
   ont toujours le même indice. */
unsigned int hacher_somme(const char *s, unsigned int m)
{
    unsigned int h = 0;
    for (size_t i = 0; s[i] != '\0'; i++) {
        h += (unsigned char)s[i];
    }
    return h % m;
}

/* Hachage polynomial évalué par la méthode de Horner :
   h = s[0]*31^(n-1) + s[1]*31^(n-2) + ... + s[n-1].
   En unsigned int, un dépassement est défini (calcul modulo 2^N),
   contrairement au dépassement d'un int, qui est un comportement indéfini. */
unsigned int hacher_chaine(const char *s, unsigned int m)
{
    unsigned int h = 0;
    for (size_t i = 0; s[i] != '\0'; i++) {
        h = h * 31u + (unsigned char)s[i];
    }
    return h % m;
}

int main(void)
{
    const char *mots[] = {"ab", "ba", "chien", "niche"};
    for (int i = 0; i < 4; i++) {
        printf("%s : somme %u, polynomial %u\n", mots[i],
               hacher_somme(mots[i], 7), hacher_chaine(mots[i], 7));
    }
    return 0;
}
