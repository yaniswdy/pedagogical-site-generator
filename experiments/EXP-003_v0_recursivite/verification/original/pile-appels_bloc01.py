
def fact_trace(n, profondeur=0):
    indent = "│ " * profondeur              # une barre par niveau d'appel
    print(f"{indent}fact({n})")             # affiché à la DESCENTE
    if n == 0:
        res = 1
    else:
        res = n * fact_trace(n - 1, profondeur + 1)
    print(f"{indent}→ {res}")               # affiché à la REMONTÉE
    return res

fact_trace(3)
