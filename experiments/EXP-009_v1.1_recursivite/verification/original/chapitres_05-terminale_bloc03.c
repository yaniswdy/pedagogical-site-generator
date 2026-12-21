int somme_acc(int n, int acc)
{
    if (n == 0)
        return acc;
    return somme_acc(n - 1, acc + n);
}