"""Vérifie un site généré : structure, liens, ressources, code affiché, contenu sans JavaScript, puis,
si un navigateur Chromium (Edge, Chrome, Chromium) est disponible, le fonctionnement réel des pages.

Usage : python -X utf8 <skill>/scripts/verifier_site.py <dossier du site> [--sans-navigateur]
Variable facultative NAVIGATEUR : chemin d'un navigateur Chromium à utiliser.
Bibliothèque standard uniquement. Lit le site ; le contrôle dans le navigateur travaille sur une copie temporaire.
Ce n'est pas un validateur HTML complet. Les règles vérifiées sont décrites dans references/verification.md.
"""
import html, json, os, pathlib, re, shutil, subprocess, sys, tempfile
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

VIDES = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
ETAPES = {"cours", "labo", "code", "defi"}
ORDRE_CHAPITRE = ["pages.js", "moteur.js", "vues.js", "simulateur.js", "activites.js", "site.js", "parcours.js"]
ORDRE_ACCUEIL = ["images.js", "carte.js", "site.js", "parcours.js"]
EXTERNE = re.compile(r"^([a-z][a-z0-9+.-]*:|//)", re.I)


class Noeud:
    def __init__(self, tag, attrs, parent):
        self.tag, self.a, self.parent, self.enfants, self.morceaux = tag, dict(attrs), parent, [], []

    def texte(self):
        return "".join(m if isinstance(m, str) else m.texte() for m in self.morceaux)

    def tous(self, tag=None):
        for e in self.enfants:
            if tag is None or e.tag == tag:
                yield e
            yield from e.tous(tag)

    def classes(self):
        return (self.a.get("class") or "").split()


class Arbre(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.racine = self.ici = Noeud("#doc", {}, None)

    def handle_starttag(self, tag, attrs):
        n = Noeud(tag, attrs, self.ici)
        self.ici.enfants.append(n); self.ici.morceaux.append(n)
        if tag not in VIDES:
            self.ici = n

    def handle_endtag(self, tag):
        n = self.ici
        while n is not self.racine and n.tag != tag:
            n = n.parent
        if n is not self.racine:
            self.ici = n.parent

    def handle_data(self, d):
        self.ici.morceaux.append(d)


def lire(f):
    a = Arbre(); a.feed(f.read_text(encoding="utf-8")); return a.racine


def lignes(t):
    return [re.sub(r"\s+", " ", l).strip() for l in t.replace("\r\n", "\n").split("\n") if l.strip()]


class Verif:
    def __init__(self, site):
        self.site, self.erreurs, self.avertis, self.notes = site, [], [], []

    def err(self, f, m): self.erreurs.append(f"{f} : {m}")
    def avert(self, f, m): self.avertis.append(f"{f} : {m}")

    # ------------------------------------------------------------------ site.js
    def config(self):
        f = self.site / "site.js"
        if not f.exists():
            self.err("site.js", "fichier absent"); return None
        t = f.read_text(encoding="utf-8")
        try:
            s = json.loads(t[t.index("{"):t.rindex("}") + 1])
        except (ValueError, json.JSONDecodeError) as e:
            self.err("site.js", f"window.Site doit être écrit en JSON strict ({e})"); return None
        for k in ("id", "course", "levels"):
            if k not in s: self.err("site.js", f"« {k} » manque")
        lv = s.get("levels", [])
        if not 3 <= len(lv) <= 10: self.err("site.js", f"{len(lv)} niveaux : il en faut de 3 à 10")
        for i, l in enumerate(lv):
            for k in ("id", "page", "title", "kind", "min", "text", "points"):
                if k not in l: self.err("site.js", f"niveau {i + 1} : « {k} » manque")
            if "page" in l and not (self.site / l["page"]).is_file(): self.err("site.js", f"page absente : {l['page']}")
        if len({l.get("id") for l in lv}) != len(lv): self.err("site.js", "identifiants de niveaux en double")
        if "{{" in t: self.err("site.js", "un champ du modèle {{…}} n'a pas été rempli")
        return s

    # ------------------------------------------------------------------ chaque page
    def page(self, f, cfg, ids_par_page):
        r, nom = lire(f), f.relative_to(self.site).as_posix()
        brut = f.read_text(encoding="utf-8")
        if "{{" in brut: self.err(nom, "un champ du modèle {{…}} n'a pas été rempli")
        h = next(r.tous("html"), None)
        if h is None or not h.a.get("lang"): self.err(nom, "attribut lang absent sur <html>")
        if not (next(r.tous("title"), None) and next(r.tous("title")).texte().strip()): self.err(nom, "<title> vide ou absent")
        ids = [e.a["id"] for e in r.tous() if "id" in e.a]
        for i in {i for i in ids if ids.count(i) > 1}: self.err(nom, f"identifiant en double : {i}")
        # liens et ressources
        for e in r.tous():
            for att in ("href", "src"):
                u = e.a.get(att)
                if u is None or u.startswith("mailto:"):
                    continue
                if u.startswith("#"):
                    if len(u) > 1 and u[1:] not in ids: self.err(nom, f"ancre introuvable : {u}")
                    continue
                if u.lower().startswith("javascript:"): self.err(nom, f"lien javascript: interdit : {u}"); continue
                if EXTERNE.match(u):
                    (self.avert if e.tag == "a" else self.err)(nom, f"adresse externe {'(lien)' if e.tag == 'a' else '(ressource : le site doit marcher hors ligne)'} : {u}")
                    continue
                p = urlsplit(u)
                if p.path.endswith("/") or p.path in ("", "."):
                    if p.path: self.err(nom, f"lien vers un dossier, nommer le fichier : {u}")
                    continue
                cible = (f.parent / unquote(p.path)).resolve()
                if not cible.is_file(): self.err(nom, f"ressource ou lien introuvable : {u}"); continue
                if self.site not in cible.parents: self.err(nom, f"lien hors du site : {u}")
                if p.fragment and cible.suffix == ".html":
                    if p.fragment not in ids_par_page.setdefault(cible, {e.a["id"] for e in lire(cible).tous() if "id" in e.a}):
                        self.err(nom, f"ancre introuvable : {u}")
        # figures
        for s in r.tous("svg"):
            if s.a.get("aria-hidden") == "true": continue
            if s.a.get("role") != "img" or not (s.a.get("aria-label") or next((t for t in s.enfants if t.tag == "title"), None)):
                self.err(nom, "figure SVG sans role=\"img\" et sans texte alternatif (aria-label ou <title>)")
        for i in r.tous("img"):
            if "alt" not in i.a: self.err(nom, f"image sans alt : {i.a.get('src')}")
        # code affiché
        for p in r.tous("pre"):
            self.code(nom, f, p)
        scripts = [pathlib.PurePosixPath(urlsplit(s.a["src"]).path).name for s in r.tous("script") if s.a.get("src")]
        for s in r.tous("script"):
            if re.search(r"\beval\s*\(|new\s+Function\b", s.texte()): self.err(nom, "eval ou new Function interdit")
        return r, scripts

    def code(self, nom, f, p):
        fichier = p.a.get("data-fichier")
        if fichier is None:
            self.err(nom, "<pre> sans data-fichier : le langage et le fichier ne sont pas déclarés"); return
        if not fichier.endswith((".c", ".h")): self.err(nom, f"data-fichier={fichier} : seul le C est autorisé dans les contenus")
        if [c.classes() for c in p.enfants] != [["language-c"]] or [m for m in p.morceaux if isinstance(m, str) and m.strip()]:
            self.err(nom, f"<pre data-fichier=\"{fichier}\"> doit contenir un seul <code class=\"language-c\"> (langage déclaré sans JavaScript)")
        if "data-depart" in p.a: return  # code de départ d'un défi : incomplet par nature, jugé par la sonde
        src, ext = p.a.get("data-source"), p.a.get("data-extrait")
        if not (src or ext):
            self.err(nom, f"<pre data-fichier=\"{fichier}\"> sans data-source ni data-extrait : code non relié à un fichier vérifié"); return
        cible = (f.parent / (src or ext)).resolve()
        if not cible.is_file() or cible.parent.name != "code":
            self.err(nom, f"{src or ext} : fichier absent ou hors du dossier code/"); return
        a, b = lignes(p.texte()), lignes(cible.read_text(encoding="utf-8"))
        if src and a != b: self.err(nom, f"le code affiché diffère de {src}")
        if ext and not any(b[i:i + len(a)] == a for i in range(len(b) - len(a) + 1)): self.err(nom, f"l'extrait affiché ne figure pas tel quel dans {ext}")

    # ------------------------------------------------------------------ règles d'un chapitre
    def chapitre(self, f, r, scripts, ids_niveaux):
        nom = f.relative_to(self.site).as_posix()
        body = next(r.tous("body"), None)
        if body is None or body.a.get("data-racine") != "../": self.err(nom, "body sans data-racine=\"../\"")
        ch = next((e for e in r.tous() if "data-chapitre" in e.a), None)
        if ch is None or ch.a["data-chapitre"] not in ids_niveaux: self.err(nom, "data-chapitre absent ou différent des id de site.js")
        secs = [e for e in r.tous("section") if "data-etape" in e.a]
        for s in secs:
            if s.a["data-etape"] not in ETAPES: self.err(nom, f"data-etape inconnue : {s.a['data-etape']}")
            if not s.a.get("id") or not s.a.get("data-titre"): self.err(nom, "section sans id ou sans data-titre")
            if s.a["data-etape"] == "labo" and len(s.texte().split()) < 20: self.err(nom, f"laboratoire #{s.a.get('id')} : explication fixe absente ou trop courte (lisible sans JavaScript)")
        etapes = [s.a["data-etape"] for s in secs]
        if etapes.count("defi") != 1 or etapes[-1:] != ["defi"]: self.err(nom, "il faut exactement une section defi, placée en dernier")
        for g in (e for e in r.tous() if "lx-goal" in e.classes()):
            bloc = g.parent
            if not any("lx-correction" in d.classes() for d in bloc.tous("details")): self.err(nom, "exercice ou défi sans details.lx-correction")
        if not any(e.tag == "svg" for e in r.tous()): self.avert(nom, "aucune figure SVG dans ce chapitre")
        self.ordre(nom, scripts, ORDRE_CHAPITRE)

    def ordre(self, nom, scripts, attendu):
        pos = [scripts.index(s) if s in scripts else -1 for s in attendu]
        manquants = [s for s, p in zip(attendu, pos) if p < 0]
        if manquants: self.err(nom, f"scripts absents : {', '.join(manquants)}")
        elif pos != sorted(pos) or scripts[-1] != "parcours.js": self.err(nom, f"ordre des scripts attendu : {' → '.join(attendu)} (parcours.js en dernier)")

    # ------------------------------------------------------------------ ensemble
    def statique(self):
        cfg = self.config()
        ids_par_page, niveaux = {}, [l.get("id") for l in (cfg or {}).get("levels", [])]
        pages = sorted(p for p in self.site.rglob("*.html") if "socle" not in p.relative_to(self.site).parts)
        if not (self.site / "socle" / "js" / "moteur.js").is_file(): self.err("socle/", "socle absent : lancer scripts/preparer.py")
        for f in pages:
            r, scripts = self.page(f, cfg, ids_par_page)
            if f.name == "index.html" and f.parent == self.site:
                ids = {e.a.get("id") for e in r.tous()}
                if not {"carte", "sommaire"} <= ids: self.err("index.html", "il faut <div id=\"carte\"> et <div id=\"sommaire\">")
                somm = next((e for e in r.tous() if e.a.get("id") == "sommaire"), None)
                liens = {a.a.get("href") for a in somm.tous("a")} if somm else set()
                for l in (cfg or {}).get("levels", []):
                    if l.get("page") not in liens: self.err("index.html", f"le sommaire sans JavaScript ne mène pas à {l.get('page')}")
                self.ordre("index.html", scripts, ORDRE_ACCUEIL)
            elif f.parent.name == "chapitres":
                self.chapitre(f, r, scripts, niveaux)
        for j in self.site.glob("js/*.js"):
            if re.search(r"\beval\s*\(|new\s+Function\b", j.read_text(encoding="utf-8")): self.err(j.name, "eval ou new Function interdit")
        if cfg:
            dans = {p.relative_to(self.site).as_posix() for p in pages}
            for p in dans - {l.get("page") for l in cfg.get("levels", [])} - {"index.html"}:
                self.avert(p, "page absente de site.js : inaccessible depuis la carte")
        return pages

    # ------------------------------------------------------------------ navigateur
    def navigateur(self, pages):
        nav = trouver_navigateur()
        if not nav:
            self.notes.append("NON VÉRIFIÉ : aucun navigateur Chromium trouvé (variable NAVIGATEUR possible). Affichage, laboratoires, simulation et défis non contrôlés dans une page réelle.")
            return
        attendus = {f"code/{a.stem}.c": a.read_text(encoding="utf-8") for a in (self.site / "code").glob("*.attendu")}
        sources = {f"code/{c.name}": c.read_text(encoding="utf-8") for c in (self.site / "code").glob("*.c")}
        with tempfile.TemporaryDirectory() as tmp:
            copie = pathlib.Path(tmp) / "site"
            shutil.copytree(self.site, copie)
            for f in pages:
                g = copie / f.relative_to(self.site)
                t = g.read_text(encoding="utf-8")
                t = t.replace("<head>", "<head><script>" + SONDE_DEBUT + "</script>", 1)
                t = re.sub(r'(<script src="[^"]*socle/js/activites\.js"></script>)', lambda m: m.group(1) + "<script>" + SONDE_MILIEU + "</script>", t, count=1)
                donnees = "window.__ATTENDUS=" + json.dumps(attendus) + ";window.__SOURCES=" + json.dumps(sources) + ";"
                t = t.replace("</body>", "<script>" + donnees.replace("</", "<\\/") + SONDE_FIN + "</script></body>", 1)
                g.write_text(t, encoding="utf-8")
            profil = pathlib.Path(tmp) / "profil"
            for f in pages:
                nom = f.relative_to(self.site).as_posix()
                try:
                    r = subprocess.run([nav, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", f"--user-data-dir={profil}",
                                        "--virtual-time-budget=30000", "--dump-dom", (copie / nom).as_uri()], capture_output=True, text=True, encoding="utf-8", timeout=120)
                except (OSError, subprocess.SubprocessError) as e:
                    self.notes.append(f"NON VÉRIFIÉ : lancement du navigateur impossible ({e})."); return
                m = re.search(r'data-sonde="([^"]*)"', r.stdout)
                if not m:
                    self.err(nom, "navigateur : la page ne s'est pas chargée jusqu'au bout (sonde muette)"); continue
                d = json.loads(html.unescape(m.group(1)))
                for e in d["erreurs"]: self.err(nom, f"navigateur : {e}")
                for e in d["avertis"]: self.avert(nom, f"navigateur : {e}")
                self.notes.append(f"{nom} : " + ", ".join(f"{k} {v}" for k, v in d["bilan"].items()))
        self.notes.append(f"Navigateur utilisé : {nav}")


def trouver_navigateur():
    if os.environ.get("NAVIGATEUR"):
        return os.environ["NAVIGATEUR"]
    for n in ("msedge", "chrome", "google-chrome", "chromium", "chromium-browser"):
        if shutil.which(n): return shutil.which(n)
    for p in (r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
              r"C:\Program Files\Google\Chrome\Application\chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"):
        if os.path.isfile(p): return p
    return None


# Sondes injectées dans la copie temporaire. Elles relèvent les erreurs JavaScript, notent ce que les pages montent,
# puis rejouent dans le moteur les programmes des activités et comparent avec les sorties vérifiées par GCC.
SONDE_DEBUT = r"""window.__err=[];addEventListener('error',function(e){__err.push((e.message||'ressource introuvable : '+(e.target&&(e.target.src||e.target.href)))+(e.lineno?' (ligne '+e.lineno+')':''));},true);
(function(c){console.error=function(){__err.push('console.error : '+[].map.call(arguments,String).join(' '));c.apply(console,arguments);};})(console.error);window.__vu={labo:[],defi:[],sim:[]};"""
SONDE_MILIEU = r"""(function(){function e(o,k,l){var f=o[k];o[k]=function(h,p){var x={hote:h,o:p};if(k==='mount'&&o===Socle.Simulateur){var pre=p&&p.code===undefined&&h.querySelector('pre[data-fichier]');x.source=pre&&(pre.getAttribute('data-source')||'').replace(/^(\.\.\/)+/,'');x.texte=pre?pre.textContent:p&&p.code;}if(o===Socle.Defi){var dp=h.querySelector('pre[data-depart]');x.depart=dp&&dp.textContent;}
__vu[l].push(x);return f.apply(this,arguments);};}e(Socle.Labo,'mount','labo');e(Socle.Defi,'mount','defi');e(Socle.Simulateur,'mount','sim');})();"""
SONDE_FIN = r"""addEventListener('load',function(){setTimeout(function(){var E=[],A=[],B={},FIN='    return 0;\n}\n';
function nl(t){return String(t).replace(/\r\n/g,'\n').split('\n').map(function(l){return l.replace(/\s+$/,'');}).join('\n').replace(/^\n+|\n+$/g,'');}
function jouer(src,N){var m=Socle.Moteur.creer(src,N),e,d=null;if(m.erreur)return{erreur:m.erreur};while((e=m.pas()))d=e;return{fin:d,erreur:d&&d.erreur};}
function retrait(l){return l.map(function(c){return c.replace(/^/gm,'    ')+'\n';}).join('');}
function remplir(c,ch){return c.replace(/\{(\w+)\}/g,function(t,n){var x=(ch||[]).filter(function(y){return y.nom===n;})[0];return x?String(x.valeur):t;});}
function grave(r){return r.erreur&&(r.erreur.genre==='syntaxe'||r.erreur.genre==='non-pris-en-charge');}
function msg(r){return r.erreur?r.erreur.genre+', ligne '+r.erreur.ligne+' : '+r.erreur.message:'';}
function ou(h){var s=h.closest('[id]');return s?'#'+s.id:'?';}
try{
if(!window.Socle||!Socle.Moteur){if(document.getElementById('carte')){B.carte=document.querySelectorAll('#carte *').length?'montée':'VIDE';if(!document.querySelectorAll('#carte *').length)E.push('la carte ne s\u2019est pas affichée');}}
else{
var vu=__vu;B.simulateurs=vu.sim.length;B.laboratoires=vu.labo.length;B.defis=vu.defi.length;
vu.sim.forEach(function(x){var w=ou(x.hote);if(!x.texte)return;var r=jouer(x.texte,x.o.notion);
 if(r.erreur)E.push(w+' : l\u2019exemple modifiable ne s\u2019exécute pas jusqu\u2019au bout dans la simulation ('+msg(r)+')');
 else if(x.source&&__ATTENDUS[x.source]!==undefined){if(nl(r.fin.sortie)!==nl(__ATTENDUS[x.source]))E.push(w+' : sortie simulée différente de la sortie GCC de '+x.source+' : «'+r.fin.sortie+'»');}
 else A.push(w+' : exemple modifiable sans sortie GCC à comparer (data-source et .attendu)');});
vu.labo.forEach(function(x){var w=ou(x.hote),o=x.o,dep=o.avant+(o.apres||FIN),r=jouer(dep,o.notion);
 if(r.erreur){E.push(w+' : programme de départ du laboratoire refusé ('+msg(r)+')');return;}
 if(o.source){if(!__SOURCES[o.source])E.push(w+' : '+o.source+' introuvable');else{if(nl(__SOURCES[o.source])!==nl(dep))E.push(w+' : avant + apres diffère de '+o.source);
  if(__ATTENDUS[o.source]!==undefined&&nl(r.fin.sortie)!==nl(__ATTENDUS[o.source]))E.push(w+' : sortie simulée du laboratoire différente de la sortie GCC');}}
 else A.push(w+' : laboratoire sans option source (programme de départ non relié à GCC)');
 (o.operations||[]).forEach(function(op){var t=jouer(o.avant+retrait([remplir(op.code,o.champs)])+(o.apres||FIN),o.notion);
  if(grave(t))E.push(w+' : opération « '+op.titre+' » refusée par le moteur ('+msg(t)+')');
  else if(t.erreur)A.push(w+' : opération « '+op.titre+' » impossible depuis l\u2019état de départ ('+msg(t)+')');});});
vu.defi.forEach(function(x){var w=ou(x.hote),o=x.o,corr=x.hote.querySelector('.lx-correction pre'),txt=corr?corr.textContent:'',ext=corr&&(corr.getAttribute('data-extrait')||'').replace(/^(\.\.\/)+/,''),r;
 if(o.cas){if(!corr){E.push(w+' : correction sans code');return;}
  o.cas.forEach(function(k){r=jouer(txt.replace(/\s*$/,'\n')+(k.suite||''),o.notion);
   if(r.erreur)E.push(w+' : la correction échoue sur « '+k.nom+' » ('+msg(r)+')'+(/#include/.test(msg(r))?' : la correction affichée doit reprendre les #include du code de départ':''));
   else{if(k.sortie!==undefined&&nl(r.fin.sortie)!==nl(k.sortie))E.push(w+' : la correction donne «'+nl(r.fin.sortie)+'» sur « '+k.nom+' », attendu «'+k.sortie+'»');
    if(k.verifier&&k.verifier(r.fin).length)E.push(w+' : la correction est refusée par verifier sur « '+k.nom+' »');
    if(k.sortie!==undefined&&ext&&__ATTENDUS[ext]!==undefined&&__ATTENDUS[ext].indexOf(String(k.sortie).trim())<0)A.push(w+' : la sortie de « '+k.nom+' » n\u2019apparaît pas dans la sortie GCC de '+ext);}});
  var dep=x.depart;
  if(dep&&o.cas.every(function(k){var t=jouer(dep.replace(/\s*$/,'\n')+(k.suite||''),o.notion);return !t.erreur&&(k.sortie===undefined||nl(t.fin.sortie)===nl(k.sortie))&&!(k.verifier&&k.verifier(t.fin).length);}))E.push(w+' : le code de départ réussit déjà tous les cas');
  if(o.cas.length<2)A.push(w+' : un seul cas : une réponse écrite en dur passerait');}
 else if(o.appels){if(!corr){E.push(w+' : correction sans code');return;}
  var l=txt.split('\n').filter(function(s){return s.trim();});r=jouer(o.avant+retrait(l)+(o.apres||FIN),o.notion);
  if(r.erreur)E.push(w+' : la correction échoue dans la simulation ('+msg(r)+')');else if(o.verifier(r.fin,l).length)E.push(w+' : la correction ne satisfait pas verifier : '+o.verifier(r.fin,l).join(' '));
  if(o.max&&l.length>o.max)E.push(w+' : la correction utilise '+l.length+' lignes pour max '+o.max);
  var r0=jouer(o.avant+(o.apres||FIN),o.notion);if(!r0.erreur&&!o.verifier(r0.fin,[]).length)E.push(w+' : l\u2019état de départ satisfait déjà verifier');}
 else{if(o.reponse===undefined)E.push(w+' : question sans reponse');if(o.programme){r=jouer(o.programme,o.notion);if(r.erreur)E.push(w+' : programme de la question refusé ('+msg(r)+')');}}});
var cachees=[].slice.call(document.querySelectorAll('[data-etape][hidden]'));cachees.forEach(function(s){s.hidden=false;});
[].forEach.call(document.querySelectorAll('svg[role=img]'),function(s){var b=s.getBoundingClientRect();if(b.width<1||b.height<1)E.push(ou(s)+' : figure SVG invisible (taille nulle)');});
cachees.forEach(function(s){s.hidden=true;});
B.figures=document.querySelectorAll('svg[role=img]').length;
var dfi=document.querySelector('[data-etape=defi]');if(dfi&&!vu.defi.some(function(x){return dfi.contains(x.hote);}))E.push('#'+dfi.id+' : le défi du chapitre n\u2019est pas monté (Socle.Defi.mount)');
}}catch(err){E.push('la sonde a échoué : '+err.message);}
B['erreurs JavaScript']=__err.length;E=__err.map(function(m){return 'JavaScript : '+m;}).concat(E);
document.documentElement.setAttribute('data-sonde',JSON.stringify({erreurs:E,avertis:A,bilan:B}));},300);});"""


def main(argv):
    if not argv or argv[0].startswith("-"):
        sys.exit(__doc__)
    site = pathlib.Path(argv[0]).resolve()
    v = Verif(site)
    pages = v.statique()
    if "--sans-navigateur" in argv:
        v.notes.append("NON VÉRIFIÉ : contrôle dans le navigateur désactivé (--sans-navigateur).")
    else:
        v.navigateur(pages)
    for t, l in (("ERREUR", v.erreurs), ("AVERTISSEMENT", v.avertis), ("NOTE", v.notes)):
        for m in l: print(f"{t:14} {m}")
    print(f"\n{len(pages)} page(s), {len(v.erreurs)} erreur(s), {len(v.avertis)} avertissement(s).")
    return len(v.erreurs)


if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1:]) else 0)
