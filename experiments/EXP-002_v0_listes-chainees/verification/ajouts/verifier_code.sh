#!/bin/bash
# AJOUT ÉVALUATEUR — EXP-002 : compilation stricte et exécution des programmes C complets (site/code/),
# des extraits C testés à part (tests_extraits.c) et des blocs Python. Lancer depuis verification/ajouts.
O=../original; T=$(mktemp -d); F="-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all"
echo "gcc $(gcc -dumpfullversion) ; options : $F ; $(python --version 2>&1)"
for f in $O/liste.c $O/exercices.c $O/variantes.c tests_extraits.c; do
  n=$(basename $f .c); echo "== $n.c"
  if gcc $F -o $T/$n.exe $f 2>$T/err.txt; then echo "compile sans avertissement"; $T/$n.exe | tr -d '\r' | sed 's/^/  /'; echo "  code retour ${PIPESTATUS[0]}"
  else echo "ÉCHEC :"; grep -E "error|warning" $T/err.txt | head -3; fi
done
echo "== Blocs C du site comparés à site/code/ (hors commentaires) : voir evaluation.md"
echo "== Blocs Python, code original seul"
for f in $O/*.py; do (cd $O && timeout 10 python -X utf8 -I $(basename $f) >/dev/null 2>$T/e.txt </dev/null); r=$?; echo "$(basename $f) : code retour $r $( [ $r != 0 ] && tail -1 $T/e.txt)"; done
echo "== Blocs Python avec ajouts (tests_python.py)"
python -X utf8 -I tests_python.py
