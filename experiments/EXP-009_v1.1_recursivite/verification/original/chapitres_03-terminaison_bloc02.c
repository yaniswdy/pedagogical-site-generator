bool est_pair(int n)
{
    if (n == 0)
        return true;
    if (n == 1)
        return false;
    return est_pair(n - 2);
}