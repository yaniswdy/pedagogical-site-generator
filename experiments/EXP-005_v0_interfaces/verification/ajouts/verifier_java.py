"""AJOUT ÉVALUATEUR — compilation (-Xlint:all -Werror) et exécution des blocs Java d'EXP-005.
Usage : python -X utf8 verifier_java.py   (depuis verification/ajouts ; fichiers produits dans un dossier temporaire)
Les blocs de ../original ne sont pas modifiés. Seules transformations, faites sur une copie : `import` remontés en tête, `public`
retiré devant les types de premier niveau (un seul fichier par unité), instructions isolées placées dans une méthode."""
import glob, os, re, subprocess, tempfile

O = "../original/"
IMP = "import java.util.*; import java.util.function.*;\n"
C2 = ["chap2-syntaxe_bloc03", "chap2-syntaxe_bloc04", "chap2-syntaxe_bloc05", "chap2-syntaxe_bloc07"]  # Forme, Cercle, Rectangle, Polygone/Carre
F5 = ["chap5-java8_bloc02"] + C2[1:]
G = "chap3-polymorphisme_bloc04"
JUNIT = """@interface Test {} class T { static void assertEquals(int a, int b) { if (a != b) throw new AssertionError(a + " != " + b); }
static void assertTrue(boolean b) { if (!b) throw new AssertionError(); } static void assertFalse(boolean b) { assertTrue(!b); } }
"""
COM = """record Document() {} record Client(String nom) { String getEmail() { return nom; } String getTelephone() { return nom; } }
record Commande(int n, Client c) { Client getClient() { return c; } int getNumero() { return n; } }
class ClientEmail { ClientEmail(String h, int p) {} void envoyerMail(String a, String b, String c) { System.out.println("mail " + a + " : " + c); } }
class PasserelleSms { void envoyer(String a, String b) { System.out.println("sms " + a + " : " + b); } }
"""
ANIM = """class Avion implements Volant { String n; Avion(String n) { this.n = n; } public void voler() { System.out.println(n + " décolle"); }
public int altitudeMax() { return 12000; } }
"""
DESSIN = "Forme[] dessin = { new Cercle(1.0), new Rectangle(2, 3), new Carre(2) };\n"
lire = lambda b: open(f"{O}{b}.txt", encoding="utf-8").read() + "\n"
ok = ko = 0


def java(nom, decl, corps="", plus="", membres="", attendu=None, erreur=None):
    """decl : blocs de types ; membres : blocs/méthodes ; corps : instructions. attendu : sortie exacte ; erreur : extrait du message javac."""
    global ok, ko
    types = "\n".join(lire(b) for b in decl) + "\n" + plus
    src = types + f"\nclass U extends Object {{ {membres}\npublic static void main(String[] argv) throws Exception {{\n{corps}\n}} }}\n"
    imports = "".join(sorted(set(re.findall(r"^import .*\n", src, re.M))))
    src = re.sub(r"^import .*\n", "", src, flags=re.M)
    src = re.sub(r"^public (?=(?:abstract |final )?(?:class|interface|record)\b)", "", src, flags=re.M)
    d = tempfile.mkdtemp()
    with open(d + "/U.java", "w", encoding="utf-8") as f:
        f.write(imports + IMP + src)
    r = subprocess.run(["javac", "-Xlint:all", "-Werror", "-J-Dstderr.encoding=UTF-8", "-J-Duser.language=en", "-encoding", "UTF-8", "U.java"], cwd=d, capture_output=True, text=True, encoding="utf-8", errors="replace")
    msg = " ".join(r.stderr.split())
    if erreur is not None:
        bon = r.returncode != 0 and all(e in msg for e in erreur)
        detail = msg[:400]
    elif r.returncode:
        bon, detail = False, msg[:600]
    else:
        x = subprocess.run(["java", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", "-Duser.language=fr", "-Duser.country=FR", "U"], cwd=d, capture_output=True, text=True, encoding="utf-8", timeout=30)
        s = x.stdout.strip()
        bon = x.returncode == 0 and (attendu is None or s == attendu)
        detail = s + x.stderr[:300]
    ok, ko = ok + bon, ko + (not bon)
    print(("OK   " if bon else "ÉCHEC"), nom, "" if bon and erreur is None and attendu is None else "→ " + detail.replace("\n", " | "))


seuls = 0
blocs = sorted(glob.glob(O + "*.txt"))
for p in blocs:
    t = lire(os.path.basename(p)[:-4])
    d = tempfile.mkdtemp()
    m = re.search(r"^public (?:abstract |final )?(?:class|interface) (\w+)", t, re.M)
    n = (m.group(1) if m else "Bloc") + ".java"
    open(f"{d}/{n}", "w", encoding="utf-8").write(t)
    seuls += subprocess.run(["javac", "-encoding", "UTF-8", n], cwd=d, capture_output=True).returncode == 0
print(f"{len(blocs)} blocs ; {seuls} compilent seuls, sans aucun ajout (les autres sont des extraits ou plusieurs fichiers réunis)\n")

print("== Cours")
java("ch1 version naïve", ["chap1-contrat_bloc01", "chap1-contrat_bloc02"])
java("ch1 version interface", ["chap1-contrat_bloc03", "chap1-contrat_bloc04", "chap1-contrat_bloc05"],
     'Panier p = new Panier(); p.ajouter(new Livre("x", 10)); System.out.println(p.total());', attendu="10.549999999999999")
java("ch2 Main", C2, "Main.main(argv);", lire("chap2-syntaxe_bloc06"), attendu="3.141592653589793\n10.0")
java("ch2 forme implicite", ["chap2-syntaxe_bloc02"])
for b, e in [("08", ["Triangle is not abstract and does not override abstract method perimetre() in Forme"]),
             ("09", ["cannot implement aire() in Forme", "attempting to assign weaker access privileges; was public"]),
             ("10", ["method does not override or implement a method from a supertype"])]:
    java("ch2 erreur annoncée bloc " + b, ["chap2-syntaxe_bloc03"], plus=lire("chap2-syntaxe_bloc" + b).replace("{ ... }", "{ return 0; }").replace("...\n", "public double perimetre() { return 0; }\n"), erreur=e)
java("ch2 erreur annoncée bloc 11", ["chap2-syntaxe_bloc03"], lire("chap2-syntaxe_bloc11"), erreur=["Forme is abstract; cannot be instantiated"])
java("ch2 erreur annoncée bloc 12", ["chap2-syntaxe_bloc03"], lire("chap2-syntaxe_bloc12"), erreur=["cannot assign a value to", "final variable NB_DIMENSIONS"])
java("ch3 bloc 1", C2, lire("chap3-polymorphisme_bloc01"))
java("ch3 erreur annoncée bloc 2", C2, lire("chap3-polymorphisme_bloc02"), erreur=["cannot find symbol", "getRayon()"])
java("ch3 bloc 3", C2, lire("chap3-polymorphisme_bloc03"), attendu="3.141592653589793\n6.0")
java("ch3 blocs 5 et 6", C2 + [G], lire("chap3-polymorphisme_bloc05") + "{" + lire("chap3-polymorphisme_bloc06") + "}", attendu="13.141592653589793\nRectangle 2.0 x 3.0")
java("ch3 bloc 7 : ClassCastException", C2, "try {" + lire("chap3-polymorphisme_bloc07") + '} catch (ClassCastException e) { System.out.println("CCE"); }', attendu="CCE")
java("ch3 bloc 8", C2, lire("chap3-polymorphisme_bloc08"), attendu="0.0")
s = lire("chap4-multiple_bloc03"); k = s.index("Canard donald")
java("ch4 blocs 1 à 3", ["chap4-multiple_bloc01", "chap4-multiple_bloc02"], s[k:], ANIM, s[:k], attendu="Donald s'envole\nA320 décolle\nDonald barbote")
java("ch4 bloc 4", ["chap4-multiple_bloc04"], "System.out.println(new Rapport().description());", attendu="Rapport annuel")
java("ch4 bloc 5 : lecture d'octets 65 puis 255", ["chap4-multiple_bloc05"],
     "FichierMemoire f = new FichierMemoire(); f.ecrire(65); f.ecrire(255); f.positionner(0); System.out.println(f.lire() + \" \" + f.lire());", attendu="65 255")
java("ch4 bloc 6", ["chap4-multiple_bloc06"], "System.out.println(new Cercle(1));", attendu="Cercle (aire = 3,14)")
java("ch5 bloc 1 : casse les classes", ["chap5-java8_bloc01"] + C2[1:3], erreur=["does not override abstract method description()"])
java("ch5 blocs 2, 3", F5, lire("chap5-java8_bloc03"), attendu="Cercle d'aire 3,14\ntrue")
java("ch5 bloc 4 (complété)", F5[:3], 'System.out.println(new Carre(2).description());', re.sub(r"public class Carre .*", "", lire(C2[3]), flags=re.S) + lire("chap5-java8_bloc04").replace("...", "public Carre(double c) { super(c, c, c, c); } public double aire() { return cotes[0] * cotes[0]; }"), attendu="Carré de côté 2.0")
java("ch5 bloc 5", C2[1:3], lire("chap5-java8_bloc05").split("\n}\n", 1)[1] + "System.out.println(f.aire());", lire("chap5-java8_bloc05").split("\n}\n", 1)[0] + "\n}\n", attendu="9.0")
java("ch5 bloc 6", ["chap5-java8_bloc06"], 'Journal j = m -> System.out.println(m.startsWith("[INFO]")); j.info("x");', attendu="true")
java("ch5 bloc 7", ["chap5-java8_bloc07"], "System.out.println(new Canard().deplacement());", attendu="vole et nage")
java("ch5 bloc 7 : conflit annoncé", ["chap5-java8_bloc07"], plus="class C2 implements Volant, Nageur { }", erreur=["types Volant and Nageur are incompatible", "inherits unrelated defaults for deplacement()"])
java("ch5 blocs 8 à 13", F5 + ["chap5-java8_bloc08"], DESSIN + "".join("{" + lire("chap5-java8_bloc" + b).replace("class GrandeAire", "class GrandeAire") + "System.out.println(n);}" for b in ("10", "11", "12", "13")), membres=lire("chap5-java8_bloc09"), attendu="1\n1\n1\n1")
s = lire("chap5-java8_bloc14"); k = s.index("// Afficher")
java("ch5 bloc 14", F5, DESSIN + s[k:], "\n".join(re.findall(r"^import .*", s, re.M)) + "\n", re.sub(r"^import .*\n", "", s[:k], flags=re.M))
java("ch6 blocs 2 et 3", ["chap6-api_bloc02"], lire("chap6-api_bloc03"), attendu="[Bernard (11.0), Moreau (14.5), Petit (16.25)]")
s = lire("chap6-api_bloc05"); k = s.index("Arrays.sort(promo, new")
java("ch6 blocs 5 et 6", ["chap6-api_bloc02"], lire("chap6-api_bloc03") + s[k:] + lire("chap6-api_bloc06") + "System.out.println(liste);", s[:k],
     attendu="[Bernard (11.0), Moreau (14.5), Petit (16.25)]\n[Petit (16.25), Moreau (14.5), Bernard (11.0)]")
for b in ("01", "04", "07"):
    print("--   ch6 bloc", b, ": interface de l'API, version simplifiée, non compilée")
java("ch6 blocs 8 et 9", [], "Collection<Integer> collection = List.of(1, 2);" + "".join("{" + lire("chap6-api_bloc" + b) + "}" for b in ("08", "09")), attendu="1\n2\n1\n2")
java("ch6 blocs 10 et 11", ["chap6-api_bloc10"], lire("chap6-api_bloc11"), attendu="0 3 6 9")
for b in ("12", "13"):
    s = lire("chap6-api_bloc" + b).split("\n", 1)
    java("ch6 bloc " + b, [], s[0], membres=s[1].replace("{ ... }", "{ return l; }"))
java("ch7 bloc 1", ["chap7-conception_bloc01"], 'new ServiceCommande().valider(new Commande(1, new Client("A")));', COM)
java("ch7 blocs 2 à 5", [f"chap7-conception_bloc0{i}" for i in (2, 3, 4)], lire("chap7-conception_bloc05") + 'service.valider(new Commande(1, new Client("A")));', COM, attendu="mail A : Votre commande n°1 est validée.")
java("ch7 blocs 6 et 7 (tests JUnit)", [f"chap7-conception_bloc0{i}" for i in (2, 4, 6)], "new V().validerEnvoieUneNotification();", COM + JUNIT + "class V extends T {" + lire("chap7-conception_bloc07") + "}")
java("ch7 blocs 8 et 9", ["chap7-conception_bloc08"], lire("chap7-conception_bloc09"), attendu="100.0\n70.0\n90.0")
java("ch7 bloc 10", ["chap7-conception_bloc10"], plus=COM)
java("ch7 bloc 11 (complété)", [], plus=COM + lire("chap7-conception_bloc11").split("// Un client")[0].replace("implements Imprimante { … }", "implements Imprimante { public void imprimer(Document d) {} }").replace("Fax { … }", "Fax { public void imprimer(Document d) {} public void numeriser(Document d) {} public void faxer(Document d, String n) {} }"))
java("ch7 bloc 12", ["chap2-syntaxe_bloc01", "chap7-conception_bloc12"])

print("\n== Exercices")
E = lambda *n: [f"exercices_bloc{i:02d}" for i in n]
L = lambda i: lire(f"exercices_bloc{i:02d}")
v = L(1).replace("    Vehicule();                            // L3\n", "").replace("int nbRoues() { return 4; }            // L5", "default int nbRoues() { return 4; }")
java("ex2 : L3", [], plus=L(1).replace("int nbRoues() { return 4; }  ", "default int nbRoues() { return 4; }"), erreur=["Vehicule();", "1 error"])
java("ex2 : L5", [], plus=L(1).replace("    Vehicule();  ", "  "), erreur=["interface abstract methods cannot have body"])
java("ex2 : L7, L9, L10, L12, L13", [], plus=v, erreur=["weaker access", "VITESSE_MAX", "Vehicule is abstract; cannot be instantiated", "limiter()", "Vehicule cannot be converted to Velo", "5 errors"])
java("ex3", E(2), "Main.main(argv);", attendu=L(3).strip())
java("ex4", E(4, 5, 6, 7, 8, 9), 'Panier p = new Panier(); System.out.println(p.plusCher() + " " + p.total()); p.ajouter(new Place("B", 30)); p.ajouter(new CarteCadeau(50)); p.ajouter(new Abonnement(10, 3)); System.out.println(p.total() + " " + p.plusCher().libelle());', attendu="null 0.0\n112.0 Carte cadeau de 50.0 €")
java("ex5", E(10, 11), '''System.out.println(inverser("interface", new PileTableau<>()) + "|" + inverser("", new PileTableau<>()) + "|");
PileTableau<Integer> p = new PileTableau<>(); for (int i = 0; i < 1000; i++) p.empiler(i); for (int i = 999; i >= 0; i--) if (p.depiler() != i) throw new Error();
try { p.depiler(); } catch (NoSuchElementException e) { System.out.println("vide"); } try { p.sommet(); } catch (NoSuchElementException e) { System.out.println(p.taille()); }''', membres=L(12), attendu="ecafretni||\nvide\n0")
java("ex6", E(13), L(14) + 'System.out.println(new Date(1, 1, 2000).equals(t[3]) + " " + t[3].equals(null));', attendu="[14/07/1789, 11/11/1918, 08/05/1945, 01/01/2000]\ntrue false")
s = L(16); k = s.index("catalogue.sort(new")
java("ex7", [], 'List<Produit> catalogue = new ArrayList<>(List.of(new Produit("b", "X", 1), new Produit("a", "X", 2), new Produit("c", "A", 3)));\n' + s[k:] + "for (Produit p : catalogue) System.out.print(p.getNom());",
     L(15).replace("// constructeur et accesseurs getNom(), getCategorie(), getPrix()", "Produit(String n, String c, double p) { nom = n; categorie = c; prix = p; } String getNom() { return nom; } String getCategorie() { return categorie; } double getPrix() { return prix; }") + s[:k], attendu="cab")
java("ex8", E(17), L(18) + 'System.out.println(new Phrase("   ").iterator().hasNext() + " " + new Phrase("").iterator().hasNext()); try { new Phrase("").iterator().next(); } catch (NoSuchElementException e) { System.out.println("NSE"); }', attendu="3\nfalse false\nNSE")
s = L(19); sB = s.replace("class B implements Bavard, Muet { }", "")
java("ex9 : B refusé", E(19), erreur=["class B inherits unrelated defaults for parler()", "1 error"])
java("ex9 : A, B corrigé, C", [], 'System.out.println(new A().parler() + "|" + new B().parler() + "|" + new C().parler());', sB + L(20), attendu="bla bla bla|bla / ...|base")
java("ex10", E(21), L(22))
java("ex11 version initiale", E(23), plus="""class Salarie { String getNom() { return ""; } double getSalaireBrut() { return 0; } } class Vacataire { String getNom() { return ""; } double getHeures() { return 0; } double getTauxHoraire() { return 0; } }
class Stagiaire { String getNom() { return ""; } double getGratification() { return 0; } }""")
s = L(25)
for c, p in (("Salarie", ["nom", "salaireBrut"]), ("Vacataire", ["nom", "heures", "tauxHoraire"]), ("Stagiaire", ["nom", "gratification"])):
    s = s.replace("// constructeur…", f"{c}(" + ", ".join(("String " if x == "nom" else "double ") + x for x in p) + ") {" + "".join(f"this.{x} = {x};" for x in p) + "}", 1)
java("ex11 version refactorisée", E(24, 26, 27), 'Paie p = new Paie(); System.out.println(p.masseSalariale(List.of(new Salarie("S", 1000), new Vacataire("V", 10, 20), new Stagiaire("T", 600), new Freelance("F", 300)))); System.out.println(p.fichePaie(new Salarie("S", 1000)) + " | " + p.fichePaie(new Freelance("F", 300)));', s, attendu="2520.0\nS : 1000.0 brut | F : 300.0")
java("ex12 tests JUnit", E(28, 29), "new V().alerteDeclencheeAuDessusDuSeuil(); new V().pasDAlerteSousLeSeuil();", JUNIT + "class V extends T {" + L(31) + "}")
java("ex12 capteur lissé", E(28, 29, 30, 32), L(33) + 'double[] x = {0}; Capteur c = new CapteurLisse(() -> ++x[0], 3); for (int i = 0; i < 5; i++) System.out.print(c.mesurer() + " ");', attendu="1.0 1.5 2.0 3.0 4.0")
print(f"\n{ok} vérifications conformes, {ko} non conforme(s)")
