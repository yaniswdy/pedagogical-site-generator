# Résultats du test des scripts du skill

Produit par `python -X utf8 tests/skill/tester_skill.py`, sur une copie du skill hors du dépôt. **0 échec(s).**

| Vérification | Résultat | Détail |
|---|---|---|
| SKILL.md : règle « Outils » et règle « Refus de permission » | ok |  |
| SKILL.md et références : aucune commande autre que python -X utf8 en exemple | ok |  |
| références : champ name="r", rôle de apres et limite des contrôles documentés | ok |  |
| modèle de chapitre : sommaire statique, un lien par section dans l'ordre | ok |  |
| modèle de chapitre : chaque tableau dans .lx-tableau | ok |  |
| références : data-libre déclaré exceptionnel, jamais pour masquer un défaut | ok |  |
| preparer.py contrôle le socle copié et affiche SOCLE OK | ok | es : C:\Users\[utilisateur]\AppData\Local\Temp\tmp4x13gz7q\skill\assets\modeles
SOCLE OK |
| preparer.py détecte un fichier indispensable absent du socle | ok | SOCLE ABSENT OU INCOMPLET : js/moteur.js — arrêter la génération. |
| site d'essai : verifier_c.py sans échec | ok | 4 programme(s), 1 fichier(s) de bibliothèque (compte.c), options : gcc -std=c11 -Wall -Wextra -Werror -pedantic. 0 échec(s). |
| site d'essai : verifier_site.py sans erreur | ok | 4 page(s), 0 erreur(s), 2 avertissement(s). |
| site d'essai : chaque activité montée dans le navigateur | ok |  |
| site d'essai : parcours guidé complet depuis la carte | ok |  |
| sans navigateur : le contrôle est déclaré non vérifié | ok |  |
| preparer.py refuse d'écrire dans le dossier du skill | ok |  |
| défaut détecté : sortie simulée différente de GCC | ok | ERREUR         chapitres/01-bases.html : navigateur : #code : sortie simulée différente de la sortie GCC de code/01-exemple.c : «refus |
| défaut détecté : correction de défi fausse | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : la correction donne «100» sur « plafond 100, dépôt 30 », attendu «70» |
| défaut détecté : instruction non prise en charge dans l'exemple modifiable | ok | ERREUR         chapitres/01-bases.html : navigateur : #code : l’exemple modifiable ne s’exécute pas jusqu’au bout dans la simulation (non-pris-en-charge, ligne  |
| défaut détecté : erreur JavaScript | ok | ERREUR         chapitres/01-bases.html : navigateur : JavaScript : Script error. |
| défaut détecté : opération de laboratoire refusée par le moteur | ok | ERREUR         chapitres/02-labo.html : navigateur : #labo : opération « Déposer » refusée par le moteur (non-pris-en-charge, ligne 9 : `char` n’est pas pris en |
| défaut détecté : code de départ déjà juste | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : le code de départ réussit déjà tous les cas |
| défaut détecté : défi non monté | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : le défi du chapitre n’est pas monté (Socle.Defi.mount) |
| défaut détecté : extrait absent de son fichier | ok | ERREUR         chapitres/02-labo.html : l'extrait affiché ne figure pas tel quel dans ../code/02-defi.c |
| défaut détecté : ressource externe | ok | ERREUR         index.html : adresse externe (ressource : le site doit marcher hors ligne) : https://cdn.example.com/x.css |
| défaut détecté : figure SVG sans texte alternatif | ok | ERREUR         chapitres/01-bases.html : figure SVG sans role="img" et sans texte alternatif (aria-label ou <title>) |
| défaut détecté : correction absente | ok | ERREUR         chapitres/02-labo.html : exercice ou défi sans details.lx-correction |
| défaut détecté : bloc de code sans langage déclaré | ok | ERREUR         chapitres/02-labo.html : <pre data-fichier="solution.c"> doit contenir un seul <code class="language-c"> (langage déclaré sans JavaScript) |
| défaut détecté : niveau incomplet dans site.js | ok | ERREUR         site.js : niveau 3 : « id » manque |
| défaut détecté : C : sortie différente de .attendu | ok | ÉCHEC  03-defi.c : sortie différente de 03-defi.attendu |
| défaut détecté : correction sans les #include du code de départ | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : la correction échoue sur « plafond 100, dépôt 30 » (invalide, ligne 1 : `Compte` demande `#incl |
| défaut détecté : C : avertissement de GCC | ok | ÉCHEC  03-defi.c : compilation |
| défaut détecté : tableau hors de son cadre défilant | ok | ERREUR         chapitres/01-bases.html : <table> hors de <div class="lx-tableau"> : un tableau large ferait déborder la page sur mobile |
| défaut détecté : page plus large que 375 px | ok | ERREUR         chapitres/01-bases.html : navigateur : #cours : à 375 px, la page fait 618 px de large (défilement horizontal de toute la page) ; en cause : <svg |
| défaut détecté : contenu coupé à 375 px | ok | AVERTISSEMENT  chapitres/01-bases.html : navigateur : #code : à 375 px, contenu coupé par son conteneur : <span> « Changez le plafond et observez le refus, puis |
| défaut détecté : figure : texte hors du cadre | ok | AVERTISSEMENT  chapitres/01-bases.html : navigateur : #cours : figure « essai texte » : « deposer(&c, 40) » sort du cadre de la figure (texte coupé) |
| défaut détecté : figure : étiquettes superposées | ok | AVERTISSEMENT  chapitres/01-bases.html : navigateur : #cours : figure « essai texte » : « deposer(&c, 40) » et « solde » se recouvrent |
| défaut détecté : figure : trait sur une étiquette | ok | AVERTISSEMENT  chapitres/01-bases.html : navigateur : #cours : figure « essai texte » : un trait traverse « deposer(&c, 40) » |
| défaut détecté : défi : correction contraire aux exigences | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : la correction ne respecte pas les exigences de méthode : restant doit utiliser solde. |
| défaut détecté : défi : contre-exemple accepté | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : contre-exemple 1 (lit le champ au lieu d’appeler solde) accepté alors que sa méthode est interd |
| défaut détecté : défi : aucun contre-exemple ne teste la méthode | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : aucun contre-exemple ne teste la méthode : tous échouent déjà sur les cas |
| défaut détecté : laboratoire : dessin figé | ok | AVERTISSEMENT  chapitres/02-labo.html : navigateur : #labo : laboratoire : « Déposer » modifie la structure, mais le dessin reste le même : seul l’état chiffré  |
| défaut détecté : question : champ inutilisable | ok | ERREUR         chapitres/01-bases.html : navigateur : #defi : question sans champ de réponse utilisable (name="r") : impossible de répondre |
| défaut détecté : défi : correction impossible à saisir | ok | ERREUR         parcours guidé : navigateur : bloqué au niveau 2 sur 3 : chapitre « labo » : #defi : la réponse de la correction ne peut pas être saisie avec les |
| défaut détecté : défi : contre-exemple refusé avant exécution | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : contre-exemple 2 (oublie le solde) refusé avant toute exécution, il n’essaie rien : Variable `r |
| défaut détecté : défi : solution fausse acceptée, cas limite manquant | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : contre-exemple 2 (oublie le solde) accepté alors que son résultat est faux : ajouter le cas lim |
| défaut détecté : défi : code à écrire sans solution fausse | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : code à écrire sans contreExemples : aucune solution fausse n’est essayée |
| défaut détecté : défi : message de réussite non vérifié | ok | AVERTISSEMENT  chapitres/03-fonction.html : navigateur : #defi : le message de réussite cite « solde », mais rien ne vérifie que le code l’utilise : exigence ap |
| défaut détecté : défi : exigences sans contre-exemples | ok | ERREUR         chapitres/03-fonction.html : navigateur : #defi : exigences de méthode sans contreExemples : aucune solution interdite n’est essayée |
| défaut détecté : défi : méthode annoncée mais non vérifiée | ok | AVERTISSEMENT  chapitres/03-fonction.html : navigateur : #defi : l’énoncé impose une méthode (« n'utilisez pas ») que le défi ne vérifie pas : déclarer exigence |
| défaut détecté : sommaire statique absent | ok | ERREUR         chapitres/02-labo.html : il faut un <nav class="lx-toc-statique"> (sommaire lisible sans JavaScript), trouvé : 0 |
| défaut détecté : sommaire statique : lien manquant | ok | ERREUR         chapitres/01-bases.html : sommaire statique différent des sections : #cours #defi au lieu de #cours #code #defi |
| défaut détecté : sommaire statique : lien en trop | ok | ERREUR         chapitres/02-labo.html : sommaire statique différent des sections : #labo #labo #defi au lieu de #labo #defi |
| non signalé : tableau large dans son cadre : défilement interne, pas de débordement | ok | 4 page(s), 0 erreur(s), 2 avertissement(s). |
| non signalé : trait caché sous une forme pleine | ok | 4 page(s), 0 erreur(s), 3 avertissement(s). |
