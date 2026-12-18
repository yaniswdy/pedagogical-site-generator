# AJOUT ÉVALUATEUR (protocole §5 bis) — EXP-003
# Exécute les blocs Python de chaque page, dans l'ordre du site, dans un espace de noms par page.
# Chaque instruction de premier niveau est exécutée à part : une erreur (volontaire ou non) est
# signalée sans arrêter la suite. Pour chaque `print(...)  # attendu` de premier niveau,
# la sortie est comparée au commentaire. Les `assert` du site comptent comme vérifications.
# `turtle` est remplacé par un module factice (pas de fenêtre). Usage : python -X utf8 tests_python.py
import ast, contextlib, glob, io, os, re, sys, types

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "original")
sys.modules["turtle"] = types.SimpleNamespace(**{n: (lambda *a, **k: None) for n in
    "forward backward left right penup pendown goto speed done hideturtle setheading".split()})

conformes, ecarts, erreurs, asserts, limites_ok = 0, [], [], 0, 0
pages = sorted({re.sub(r"_bloc\d+\.py$", "", os.path.basename(f)) for f in glob.glob(os.path.join(ORIG, "*.py"))})
for page in pages:
    ns = {"__name__": "__main__"}
    for f in sorted(glob.glob(os.path.join(ORIG, f"{page}_bloc*.py"))):
        src = open(f, encoding="utf-8").read()
        lignes = src.splitlines()
        for st in ast.parse(src).body:
            ligne = lignes[st.lineno - 1]
            m = re.search(r"#\s*(.+)$", ligne)
            est_print = isinstance(st, ast.Expr) and isinstance(st.value, ast.Call) \
                and getattr(st.value.func, "id", "") == "print" and m and st.lineno == st.end_lineno
            buf = io.StringIO()
            try:
                with contextlib.redirect_stdout(buf):
                    exec(compile(ast.Module([st], []), f, "exec"), ns)
                if isinstance(st, ast.Assert):
                    asserts += 1
            except BaseException as e:
                erreurs.append(f"{os.path.basename(f)} l.{st.lineno} : {type(e).__name__} — {ligne.strip()[:70]}")
                continue
            if est_print:
                sortie, attendu = buf.getvalue().strip(), m.group(1).strip()
                if sortie and (attendu.startswith(sortie) or sortie in attendu):
                    conformes += 1
                else:
                    ecarts.append(f"{os.path.basename(f)} l.{st.lineno} : sortie {sortie!r} / annoncé {attendu!r}")

    # Cas limites ajoutés par l'évaluateur (évalués dans l'espace de noms de la page)
    LIMITES = {
        "introduction": ["fact(0) == 1", "somme_rec(0) == 0"],
        "concevoir": ["maximum([7]) == 7", "maximum([3, 9, 2]) == 9", "puissance_rapide(2, 0) == 1",
                      "puissance_rapide(2, 10) == 1024", "est_palindrome('')", "est_palindrome('a')",
                      "not est_palindrome('ab')"],
        "formes": ["fact_acc(0) == 1", "fib_acc(0) == 0", "fib_acc(1) == 1", "est_pair(0)",
                   "somme_imbriquee([]) == 0", "pgcd(7, 0) == 7", "somme_imbriquee_pile([[], [[]]]) == 0"],
        "structures": ["tri_fusion([]) == []", "tri_fusion([1]) == [1]", "tri_fusion([3, 1, 2, 1]) == [1, 1, 2, 3]",
                       "recherche_dicho([], 5) in (-1, None, False)", "recherche_dicho([1, 3, 5], 4) in (-1, None, False)",
                       "recherche_dicho([1, 3, 5], 5) not in (-1, None, False)", "hauteur(None) in (0, -1)"],
        "backtracking": ["(lambda b: (__import__('contextlib').redirect_stdout(b).__enter__(), sous_ensembles([]), b.getvalue())[2])(__import__('io').StringIO()) == '[]\\n'", "len(permutations([1, 2, 3])) == 6",
                         "len(n_reines(4)) == 2 if isinstance(n_reines(4), list) else n_reines(4) == 2"],
        "complexite": ["fib_memo(0) == 0", "fib_memo(30) == 832040"],
    }
    for expr in LIMITES.get(page, []):
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                ok = eval(expr, ns)
        except BaseException as e:
            ok = f"{type(e).__name__}: {e}"
        if ok is True:
            limites_ok += 1
        else:
            ecarts.append(f"cas limite {page} : {expr} -> {ok}")

print(f"cas limites conformes : {limites_ok}")
print(f"print annotés conformes : {conformes} ; assert du site passés : {asserts}")
print(f"écarts à examiner ({len(ecarts)}) :", *ecarts, sep="\n  ")
print(f"erreurs levées ({len(erreurs)}) :", *erreurs, sep="\n  ")
