void monter(int n)
{
    if (n == 0)
        return;
    monter(n - 1);
    printf("%d ", n);
}