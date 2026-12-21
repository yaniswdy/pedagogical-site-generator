/* Hachage par division : un indice entre 0 et CAPACITE - 1
   pour toute clé positive ou nulle. */
int hacher(int cle)
{
    return cle % CAPACITE;
}