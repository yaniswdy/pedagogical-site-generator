int vider_et_sommer(Pile *p)
{
    int somme = 0;
    while (!est_vide(p)) {      /* la condition protège chaque appel à depiler */
        somme += depiler(p);
    }
    return somme;               /* pile vide au départ : la boucle ne tourne pas, on renvoie 0 */
}