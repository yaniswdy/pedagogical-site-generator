/* Version récursive terminale : acc contient le produit déjà calculé.
   Appel initial : factorielle_acc(n, 1). */
int factorielle_acc(int n, int acc)
{
    if (n == 0)
        return acc;                          /* tout est déjà dans acc */
    return factorielle_acc(n - 1, n * acc);  /* appel terminal : plus rien à faire après */
}