#!/bin/bash
# AJOUT ÉVALUATEUR — compile et exécute les blocs d'EXP-004. Usage : bash verifier_code.sh
cd "$(dirname "$0")" || exit 1
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
F="-std=c11 -Wall -Wextra -pedantic -Werror"
seuls=0; for f in ../original/*.c; do gcc $F -fsyntax-only "$f" 2>/dev/null && seuls=$((seuls+1)); done
echo "C, chaque bloc seul : $seuls/15 compilent (les autres sont des fragments qui utilisent le type Arbre défini au chapitre 1)"
gcc $F tests_extraits.c -o "$T/a.exe" && echo "C, 15 blocs réunis : compile sans avertissement" && { "$T/a.exe"; echo "code retour : $?"; }
echo "-- avec UBSan (arrêt au premier comportement indéfini) --"
gcc $F -fsanitize=undefined -fsanitize-trap=all tests_extraits.c -o "$T/u.exe" && { "$T/u.exe"; echo "code retour : $?"; }
echo "-- Python --"; python -X utf8 tests_python.py
