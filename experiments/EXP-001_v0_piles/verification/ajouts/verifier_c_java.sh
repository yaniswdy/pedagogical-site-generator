#!/bin/bash
# AJOUT ÉVALUATEUR — compilation stricte et exécution des exemples C et Java de EXP-001.
# Usage : bash verifier_c_java.sh   (depuis verification/ajouts ; binaires dans un dossier temporaire)
O=../original; T=$(mktemp -d); F="-std=c11 -Wall -Wextra -pedantic -Werror -fsanitize=undefined -fsanitize-trap=all"
echo "gcc $(gcc -dumpfullversion) ; options : $F"
for f in $O/03-implementations_bloc01.c $O/03-implementations_bloc02.c $O/03-implementations_bloc03.c $O/05-exercices_bloc03.c inverser_test.c pile_vide_test.c; do
  n=$(basename $f .c); echo "== $n (compilation seule)"
  if gcc $F -o $T/$n.exe $f 2>$T/err.txt; then echo "compile sans avertissement"; else echo "ÉCHEC :"; grep -E "error|warning" $T/err.txt | head -3; continue; fi
  case $n in
    pile_vide_test) for a in vide debordement; do $T/$n.exe $a 2>&1 | tr -d '\r' | sed "s/^/  [$a] /"; echo "  [$a] code retour ${PIPESTATUS[0]}"; done ;;
    05-exercices_bloc03) ;;
    *) $T/$n.exe | tr -d '\r' | sed 's/^/  /'; echo "  code retour ${PIPESTATUS[0]}" ;;
  esac
done
echo "== 03-implementations_bloc07.java"
cp $O/03-implementations_bloc07.java $T/ExemplePile.java
(cd $T && javac -Xlint:all -encoding UTF-8 ExemplePile.java && echo "compile sans avertissement" && java -Dstdout.encoding=UTF-8 ExemplePile | tr -d '\r' | sed 's/^/  /')
