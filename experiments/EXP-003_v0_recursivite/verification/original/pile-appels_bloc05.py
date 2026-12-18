
def c(n):
    if n == 0:
        print("*")
        return
    print(n)
    c(n - 1)
    print(n)
