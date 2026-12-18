"""Vérifications automatiques d'un site généré (grille v1.1 : T1, T2, T3, présence G2/G4/U5).

Usage : python -X utf8 outils/verifier_site.py <dossier site> [<dossier où extraire le code>]
        python -X utf8 outils/verifier_site.py --selftest
Bibliothèque standard uniquement. N'est pas un validateur HTML complet (cf. limites de la grille).
"""
import html, os, re, sys
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

VIDES = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
# Balises dont la fermeture est facultative en HTML5 : pas comptées comme erreurs si non fermées.
OPTIONNELLES = {"p", "li", "dt", "dd", "tr", "td", "th", "thead", "tbody", "tfoot", "option", "colgroup", "caption"}
EXTERNE = re.compile(r"^(https?:)?//", re.I)


class Analyse(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pile, self.erreurs, self.ids, self.liens, self.ressources = [], [], set(), [], []
        self.images, self.svg, self.sans_alt, self.code, self.dans_code = 0, 0, [], [], None
        self.mots = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "a" and a.get("name"):
            self.ids.add(a["name"])
        if tag == "a" and a.get("href"):
            self.liens.append(a["href"])
        for att in ("src", "href"):
            if a.get(att) and tag != "a":
                self.ressources.append((tag, a[att]))
        if tag == "img":
            self.images += 1
            if not (a.get("alt") or "").strip():
                self.sans_alt.append(a.get("src"))
        if tag == "svg":
            self.svg += 1
        if tag == "pre":
            self.lang_pre = a.get("data-lang")
        if tag == "code" and self.pile and self.pile[-1][0] == "pre":
            # langage annoncé par class="language-x" ou data-lang="x" (sur <code> ou sur <pre>)
            lang = a.get("data-lang") or self.lang_pre
            self.dans_code = [f"language-{lang}" if lang else (a.get("class") or ""), ""]
        if tag not in VIDES:
            self.pile.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VIDES and self.pile and self.pile[-1][0] == tag:
            self.pile.pop()

    def handle_endtag(self, tag):
        if tag == "code" and self.dans_code is not None:
            self.code.append(tuple(self.dans_code))
            self.dans_code = None
        if tag in VIDES:
            return
        noms = [t for t, _ in self.pile]
        if tag not in noms:
            self.erreurs.append(f"ligne {self.getpos()[0]} : </{tag}> sans ouverture")
            return
        while self.pile:
            t, l = self.pile.pop()
            if t == tag:
                break
            if t not in OPTIONNELLES:
                self.erreurs.append(f"ligne {l} : <{t}> fermé implicitement par </{tag}> (ligne {self.getpos()[0]})")

    def handle_data(self, data):
        if self.dans_code is not None:
            self.dans_code[1] += data
        self.mots += data.lower()

    def fin(self):
        for t, l in self.pile:
            if t not in OPTIONNELLES and t not in {"html", "body", "head"}:
                self.erreurs.append(f"ligne {l} : <{t}> jamais fermé")


def analyser(chemin):
    p = Analyse()
    with open(chemin, encoding="utf-8") as f:
        p.feed(f.read())
    p.close()
    p.fin()
    return p


def main(site, extraction=None):
    fichiers = sorted(os.path.join(r, n) for r, _, ns in os.walk(site) for n in ns)
    pages = [f for f in fichiers if f.lower().endswith((".html", ".htm"))]
    analyses = {f: analyser(f) for f in pages}
    print(f"Fichiers : {len(fichiers)} dont {len(pages)} pages HTML")
    for f in fichiers:
        print("  ", os.path.relpath(f, site))

    print("\n== T1 Structure HTML ==")
    for f, a in analyses.items():
        print(f"{os.path.relpath(f, site)} : {len(a.erreurs)} défaut(s)")
        for e in a.erreurs:
            print("   ", e)

    print("\n== T2 Ressources externes ==")
    css = [f for f in fichiers if f.lower().endswith(".css")]
    n = 0
    for f, a in analyses.items():
        for tag, url in a.ressources:
            if EXTERNE.match(url):
                n += 1
                print(f"{os.path.relpath(f, site)} : <{tag}> {url}")
    for f in css + pages:
        with open(f, encoding="utf-8") as fh:
            for m in re.finditer(r"(@import\s+[\"']?|url\(\s*[\"']?)((https?:)?//[^\"')\s]+)", fh.read(), re.I):
                n += 1
                print(f"{os.path.relpath(f, site)} : CSS {m.group(2)}")
    print(f"Total ressources externes : {n}")
    for f, a in analyses.items():
        ext = [u for u in a.liens if EXTERNE.match(u)]
        if ext:
            print(f"(liens <a> sortants, hors T2) {os.path.relpath(f, site)} : {ext}")

    print("\n== T3 Liens internes ==")
    total, casses = 0, 0
    for f, a in analyses.items():
        cibles = a.liens + [u for t, u in a.ressources]
        for u in cibles:
            if EXTERNE.match(u) or u.startswith(("mailto:", "javascript:", "data:")):
                continue
            total += 1
            s = urlsplit(u)
            dest = os.path.normpath(os.path.join(os.path.dirname(f), unquote(s.path))) if s.path else f
            ok = os.path.isfile(dest)
            if ok and s.fragment and dest in analyses:
                ok = unquote(s.fragment) in analyses[dest].ids
            if not ok:
                casses += 1
                print(f"CASSÉ {os.path.relpath(f, site)} -> {u}")
    print(f"Liens internes : {total}, cassés : {casses}")

    print("\n== Présence (G2, G4, U5) et blocs de code ==")
    for f, a in analyses.items():
        print(f"{os.path.relpath(f, site)} : img={a.images} svg={a.svg} img_sans_alt={len(a.sans_alt)} "
              f"blocs_code={len(a.code)} 'exercice'={a.mots.count('exercice')} "
              f"'correction'/'corrigé'={a.mots.count('correction') + a.mots.count('corrigé')}")

    if extraction:
        os.makedirs(extraction, exist_ok=True)
        ext = {"c": ".c", "java": ".java", "python": ".py", "py": ".py"}
        for f, a in analyses.items():
            base = os.path.splitext(os.path.relpath(f, site))[0].replace(os.sep, "_")
            for i, (classe, texte) in enumerate(a.code, 1):
                lang = re.search(r"(?:language|lang)-(\w+)", classe)
                suffixe = ext.get(lang.group(1).lower(), ".txt") if lang else ".txt"
                nom = os.path.join(extraction, f"{base}_bloc{i:02d}{suffixe}")
                with open(nom, "w", encoding="utf-8", newline="\n") as out:
                    out.write(texte)
        print(f"\nBlocs extraits (texte brut, entités HTML décodées) dans {extraction}")


def selftest():
    import tempfile
    d = tempfile.mkdtemp()
    with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
        f.write('<html><body id="h"><div><p>a<span>b</div><a href="#h">x</a><a href="#nope">y</a>'
                '<img src="https://x/y.png"><pre><code class="language-c">int a &lt; 1;</code></pre></body></html>')
    a = analyser(os.path.join(d, "index.html"))
    assert any("<span>" in e for e in a.erreurs), a.erreurs
    assert a.code == [("language-c", "int a < 1;")], a.code
    assert a.sans_alt == ["https://x/y.png"]
    # extraction : class="lang-x" doit donner la bonne extension (cas d'EXP-002), <pre data-lang="x"> aussi (EXP-004)
    with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
        f.write('<html><body><pre><code class="lang-python">x = 1</code></pre><pre data-lang="c"><code>int x;</code></pre></body></html>')
    import contextlib, io
    with contextlib.redirect_stdout(io.StringIO()):
        main(d, os.path.join(d, "ext"))
    assert sorted(os.listdir(os.path.join(d, "ext"))) == ["index_bloc01.py", "index_bloc02.c"], os.listdir(os.path.join(d, "ext"))
    print("selftest OK")


if __name__ == "__main__":
    if sys.argv[1:] == ["--selftest"]:
        selftest()
    else:
        main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
