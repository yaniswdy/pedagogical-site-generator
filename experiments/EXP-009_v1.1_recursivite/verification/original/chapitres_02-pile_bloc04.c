void mystere(int n)
{
    if (n == 0) {
        printf("0");
        return;
    }
    printf("%d", n);
    mystere(n - 1);
    printf("%d", n);
}