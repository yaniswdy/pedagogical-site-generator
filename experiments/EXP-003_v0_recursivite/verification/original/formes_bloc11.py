
def fact_iter(n):
    acc = 1
    while n != 0:
        n, acc = n - 1, acc * n
    return acc
