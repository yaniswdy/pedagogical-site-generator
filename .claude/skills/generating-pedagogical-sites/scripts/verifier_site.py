"""Vérifie un site généré : structure, liens, ressources, code affiché, contenu sans JavaScript, puis,
si un navigateur Chromium (Edge, Chrome, Chromium) est disponible, le fonctionnement réel des pages.

Usage : python -X utf8 <skill>/scripts/verifier_site.py <dossier du site> [--sans-navigateur]
Variable facultative NAVIGATEUR : chemin d'un navigateur Chromium à utiliser.
Bibliothèque standard uniquement. Lit le site ; le contrôle dans le navigateur travaille sur une copie temporaire.
Ce n'est pas un validateur HTML complet. Les règles vérifiées sont décrites dans references/verification.md.
"""
import concurrent.futures, html, json, os, pathlib, re, shutil, subprocess, sys, tempfile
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
        for t in r.tous("table"):
            if not (t.parent.tag == "div" and "lx-tableau" in t.parent.classes()):
                self.err(nom, "<table> hors de <div class=\"lx-tableau\"> : un tableau large ferait déborder la page sur mobile")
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
        nav = [e for e in r.tous("nav") if "lx-toc-statique" in e.classes()]
        if len(nav) != 1: self.err(nom, f"il faut un <nav class=\"lx-toc-statique\"> (sommaire lisible sans JavaScript), trouvé : {len(nav)}")
        else:
            liens, attendus = [a.a.get("href") for a in nav[0].tous("a")], ["#" + s.a.get("id", "") for s in secs]
            if liens != attendus: self.err(nom, f"sommaire statique différent des sections : {' '.join(liens)} au lieu de {' '.join(attendus)}")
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
        # un fichier du profil peut rester verrouillé un instant après la fermeture du navigateur (Windows)
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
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
            (copie / "sonde-parcours.html").write_text(PAGE_PARCOURS, encoding="utf-8")
            noms = [f.relative_to(self.site).as_posix() for f in pages]
            if "index.html" in noms: noms.append("sonde-parcours.html")

            # un profil par page : le parcours guidé part d'une progression vide. Carte sans animation continue : elle épuiserait le délai
            def ouvrir(i):
                cmd = [nav, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", f"--user-data-dir={pathlib.Path(tmp) / f'profil{i}'}",
                                       "--window-size=1280,900", *(["--force-prefers-reduced-motion"] if "/" not in noms[i] else []), f"--virtual-time-budget={BUDGET}", "--dump-dom", (copie / noms[i]).as_uri()]
                for essai in (1, 2):  # il arrive que le navigateur se bloque ou se ferme sans réponse : un seul nouvel essai
                    try:
                        dom = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", timeout=DELAI).stdout
                        if dom.strip(): return dom
                    except subprocess.TimeoutExpired:
                        if essai == 2: raise
                return ""
            with concurrent.futures.ThreadPoolExecutor(4) as ex:
                sorties = [ex.submit(ouvrir, i) for i in range(len(noms))]
            for nom, s in zip(noms, sorties):
                nom = "parcours guidé" if nom == "sonde-parcours.html" else nom
                try:
                    dom = s.result()
                except subprocess.TimeoutExpired:
                    self.err(nom, f"navigateur : contrôle non terminé en {DELAI} s"); continue
                except (OSError, subprocess.SubprocessError) as e:
                    self.notes.append(f"NON VÉRIFIÉ : lancement du navigateur impossible ({e})."); return
                m = re.search(r'data-sonde="([^"]*)"', dom)
                if not m:
                    self.err(nom, "navigateur : la page ne s'est pas chargée jusqu'au bout (sonde muette)" if dom.strip() else "navigateur : aucune réponse du navigateur, page NON VÉRIFIÉE"); continue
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


# Fonctions ajoutées en V2 (défauts d'EXP-007 à EXP-009) : exigences de méthode des défis, figures, affichage à 375 px.
# Le navigateur sans interface ne descend pas sous ~500 px de fenêtre (--window-size=375 donne 496 px) : la page est donc
# rechargée dans un cadre de 375 px (même profil, donc même progression), qui parcourt ses sections dans l'ordre et
# renvoie ses mesures par postMessage. La largeur réelle du cadre est contrôlée ; sinon le contrôle est NON VÉRIFIÉ.
SONDE_FONCTIONS = r"""var MESURE=location.search.indexOf('mesure=375')>=0;
function sansBalises(h){return String(h).replace(/<[^>]+>/g,'');}
function decrire(e){var t=(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,50),c=typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/)[0]:'',s=e.closest('[data-etape]'),z=s?null:e.closest('.lx-toc,.lx-head,.lx-pager,header,nav,footer');
 return '<'+e.tagName.toLowerCase()+c+'>'+(t?' « '+t+' »':'')+(s&&s.id?' dans #'+s.id:z?' dans <'+z.tagName.toLowerCase()+(z.classList[0]?'.'+z.classList[0]:'')+'>':'');}
/* solutions à refuser. Exigences de méthode : la correction les respecte, et un contre-exemple au moins, juste sur les cas, est refusé
   pour sa seule méthode. Sans exigences, les contre-exemples sont des solutions fausses que les cas refusent.
   Ces contrôles montrent que le défi refuse CES solutions, pas qu'il les refuse toutes ni que la correction est juste en général. */
function exigences(w,o,txt,hote,E,A){var but=hote.querySelector('.lx-goal'),enonce=but?but.textContent:'',methode=!!(o.exigences&&o.exigences.length),ce=o.contreExemples||[],testee=0;
 if(!methode){
  var m=/appel[^.]{0,40}terminal|terminale|sans boucle|sans (utiliser )?(de )?(while|for)\b|récursi\w*|sans malloc|sans allouer|n['’]utilisez pas|interdit\w*/i.exec(enonce);
  if(m&&!/non vérifié/i.test(enonce))A.push(w+' : l\u2019énoncé impose une méthode (« '+m[0]+' ») que le défi ne vérifie pas : déclarer exigences et contreExemples, ou écrire dans l\u2019énoncé que ce point n\u2019est pas vérifié');
 }else{var r=Socle.Defi.examiner(o,txt);
  if(r.r.erreur||r.raisons.length)E.push(w+' : la correction ne respecte pas les exigences de méthode : '+sansBalises(r.raisons.join(' ')||r.r.erreur.message));}
 if(!ce.length){if(methode)E.push(w+' : exigences de méthode sans contreExemples : aucune solution interdite n\u2019est essayée');
  else (hote.closest('[data-etape=defi]')?E:A).push(w+' : code à écrire sans contreExemples : aucune solution fausse n\u2019est essayée');}
 ce.forEach(function(c,i){var nom='contre-exemple '+(i+1)+(c.raison?' ('+c.raison+')':''),b=Socle.Defi.examiner(o,c.code||''),a;
  if(b.r.erreur&&!b.r.etapes.length){E.push(w+' : '+nom+' refusé avant toute exécution, il n\u2019essaie rien : '+sansBalises(b.r.erreur.message));return;}
  if(!b.r.erreur&&!b.raisons.length){E.push(w+' : '+nom+' accepté alors que '+(methode?'sa méthode est interdite ou son résultat faux':'son résultat est faux')+' : ajouter le cas limite ou l\u2019exigence qui le refuse');return;}
  a=Socle.Defi.examiner(Object.assign({},o,{exigences:[]}),c.code||'');if(!a.r.erreur&&!a.raisons.length)testee++;});
 if(methode&&ce.length&&!testee)E.push(w+' : aucun contre-exemple ne teste la méthode : tous échouent déjà sur les cas');
 /* message de réussite : une fonction citée comme utilisée doit être exigée */
 Object.keys(o.notion&&o.notion.operations||{}).forEach(function(f){var re=new RegExp('\\b'+f+'\\b');
  if(re.test(sansBalises(o.explication||''))&&re.test(txt)&&f!==o.fonction&&!(o.exigences||[]).some(function(x){return x.split(':')[1]===f;}))A.push(w+' : le message de réussite cite « '+f+' », mais rien ne vérifie que le code l\u2019utilise : exigence appelle:'+f+', ou message à reformuler');});}
/* figures : avertissements seulement, car des faux positifs sont possibles ; data-libre sur un élément l'exclut */
function figures(A){var n=0;
 [].forEach.call(document.querySelectorAll('svg[role=img]'),function(s){var R=s.getBoundingClientRect();if(R.width<1||s.closest('[data-libre]'))return;
  var sec=s.closest('[id]'),w=(sec?'#'+sec.id:'?')+' : figure « '+(s.getAttribute('aria-label')||'').slice(0,40)+' » : ';
  var tx=[].filter.call(s.querySelectorAll('text'),function(t){return t.textContent.trim()&&!t.closest('[data-libre]');}).map(function(t){var b=t.getBoundingClientRect(),m=b.height*0.2;return{t:t.textContent.trim().replace(/\s+/g,' ').slice(0,30),b:b,e:{left:b.left+1,right:b.right-1,top:b.top+m,bottom:b.bottom-m}};}).filter(function(x){return x.b.width>0;});
  var pleins=[].filter.call(s.querySelectorAll('rect,circle,ellipse,polygon,path'),function(f){var c=getComputedStyle(f);return c.fill!=='none'&&c.fillOpacity!=='0';}).map(function(f){return{f:f,b:f.getBoundingClientRect()};}),dits={};
  function dans(p,b,m){return p.x>b.left+m&&p.x<b.right-m&&p.y>b.top+m&&p.y<b.bottom-m;}
  function dire(m){if(dits[w+m])return;dits[w+m]=1;if(n<60)A.push(w+m);n++;}
  tx.forEach(function(x){if(x.b.left<R.left-1||x.b.right>R.right+1||x.b.top<R.top-1||x.b.bottom>R.bottom+1)dire('« '+x.t+' » sort du cadre de la figure (texte coupé)');});
  for(var i=0;i<tx.length;i++)for(var j=i+1;j<tx.length;j++){var a=tx[i].b,b=tx[j].b,ix=Math.min(a.right,b.right)-Math.max(a.left,b.left),iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
   if(ix>0&&iy>0&&ix*iy>0.2*Math.min(a.width*a.height,b.width*b.height))dire('« '+tx[i].t+' » et « '+tx[j].t+' » se recouvrent');}
  [].forEach.call(s.querySelectorAll('line,path,polyline'),function(l){if(l.closest('[data-libre]'))return;var cs=getComputedStyle(l),L,M;if(cs.stroke==='none'||cs.display==='none'||cs.visibility==='hidden')return;
   try{L=l.getTotalLength();M=l.getScreenCTM();}catch(e){return;}if(!(L>0)||!M)return;
   function pt(d){var p=l.getPointAtLength(d),q=s.createSVGPoint();q.x=p.x;q.y=p.y;return q.matrixTransform(M);}
   var fleche=(l.getAttribute('marker-end')||cs.markerEnd||'none')!=='none',fin=pt(L),vus={};
   var dessus=pleins.filter(function(f){return l.compareDocumentPosition(f.f)&4;}).map(function(f){return f.b;}); /* formes peintes après le trait : elles le cachent */
   function cache(p){return dessus.some(function(b){return dans(p,b,0);});}
   if(fleche&&!cache(fin))tx.forEach(function(x,k){if(dans(fin,x.e,-3)){vus[k]=1;dire('pointe de flèche sur « '+x.t+' »');}});
   for(var d=0;d<=L;d+=3){var p=pt(d);if(!cache(p))tx.forEach(function(x,k){if(!vus[k]&&dans(p,x.e,0)){vus[k]=1;dire('un trait traverse « '+x.t+' »');}});}});
  [].forEach.call(s.querySelectorAll('rect'),function(r){var b=r.getBoundingClientRect();if(b.width<4||b.height<4||b.width>R.width*0.9)return;
   tx.forEach(function(x){var c={x:(x.b.left+x.b.right)/2,y:(x.b.top+x.b.bottom)/2};if(dans(c,b,0)&&(x.b.left<b.left-1||x.b.right>b.right+1))dire('« '+x.t+' » dépasse de sa boîte');});});});
 return n;}
/* dans le cadre de 375 px : chaque section, dans l'ordre (la progression s'enregistre comme pour un étudiant) */
function mesure375(){var D=document.documentElement,ids=[].map.call(document.querySelectorAll('[data-etape]'),function(s){return s.id;}),res=[],i=0;
 D.style.scrollbarWidth='none'; /* barres de défilement superposées, comme sur un téléphone */
 if(!ids.length)ids=[''];
 function coupe(a){var o=getComputedStyle(a);return /hidden|clip/.test(o.overflowX)&&o.textOverflow!=='ellipsis';}
 function defile(e){for(var a=e.parentElement;a;a=a.parentElement)if(/auto|scroll/.test(getComputedStyle(a).overflowX))return true;return false;}
 function cause(W){var c=[].filter.call(document.querySelectorAll('body *'),function(e){var b=e.getBoundingClientRect(),cs=getComputedStyle(e);
   return b.width&&b.right>W+1&&!defile(e)&&!e.closest('svg *')&&(e.matches('code,table,svg,img,pre,canvas')||/nowrap|pre/.test(cs.whiteSpace)||/absolute|fixed/.test(cs.position));});
  c=c.filter(function(e){return !c.some(function(x){return x!==e&&e.contains(x);});});
  if(c.length)return c.slice(0,3).map(decrire).join(' ; ');
  var e=document.body;for(var d=0;d<30;d++){var t=null;for(var k=0;k<e.children.length&&!t;k++){var x=e.children[k],v=x.style.display;x.style.display='none';if(D.scrollWidth<=W+1)t=x;x.style.display=v;}if(!t)break;e=t;}
  return e===document.body?'non identifié':decrire(e);}
 function un(){var W=D.clientWidth,sw=D.scrollWidth,r={id:ids[i],W:W,sw:sw,masques:[],internes:0},sec=document.querySelector('[data-etape]:not([hidden])')||document.body;
  if(sw>W+1)r.cause=cause(W);
  var ti=document.querySelector('.lx-head .lx-chapter'),th=document.querySelector('.lx-head .lx-theme');
  if(ti&&th){var x=ti.getBoundingClientRect(),y=th.getBoundingClientRect(),dx=Math.min(x.right,y.right)-Math.max(x.left,y.left),dy=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(dx>1&&dy>1)r.titre=Math.round(dx);}
  [].forEach.call(sec.querySelectorAll('*'),function(e){if(e.closest('svg *')||e.closest('.lx-ed-main')||e.closest('#carte'))return; /* éditeur : le calque suit la zone de saisie ; carte : cadrage voulu */
   if(/auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1)r.internes++;
   var b=e.getBoundingClientRect();if(!b.width)return;for(var a=e.parentElement;a&&a!==sec.parentElement;a=a.parentElement)if(coupe(a)){if(b.right>a.getBoundingClientRect().right+1&&r.masques.length<3)r.masques.push(decrire(e));break;}});
  return r;}
 (function suite(){if(i>=ids.length){parent.postMessage({sonde375:res,largeur:innerWidth},'*');return;}
  if(ids[i])location.hash='#'+ids[i];setTimeout(function(){res.push(un());i++;suite();},700);})();}
/* dans la page : charge le cadre de 375 px, attend ses mesures (30 s de temps virtuel au plus), puis appelle fin */
function mobile(E,A,B,fin){var fait=false,f=document.createElement('iframe');
 function finir(){if(fait)return;fait=true;f.remove();fin();}
 addEventListener('message',function(ev){var d=ev.data;if(!d||!d.sonde375||fait)return;
  if(d.largeur!==375){B['375 px']='NON VÉRIFIÉ (largeur obtenue : '+d.largeur+' px)';finir();return;}
  var larges=0,internes=0,titre=d.sonde375.filter(function(r){return r.titre;})[0];
  if(titre)E.push('en-tête : à 375 px, le titre du chapitre recouvre le bouton de thème ('+titre.titre+' px)');
  d.sonde375.forEach(function(r){var ici=r.id?'#'+r.id:'page';internes+=r.internes;
   if(r.sw>r.W+1){larges++;E.push(ici+' : à 375 px, la page fait '+r.sw+' px de large (défilement horizontal de toute la page) ; en cause : '+(r.cause||'non identifié'));}
   r.masques.forEach(function(m){A.push(ici+' : à 375 px, contenu coupé par son conteneur : '+m);});});
  B['375 px']=larges+' section(s) trop large(s) sur '+d.sonde375.length+', '+internes+' défilement(s) interne(s) voulu(s), largeur réelle 375 px';finir();});
 f.style.cssText='position:absolute;left:0;top:0;width:375px;height:812px;border:0;visibility:hidden';
 f.src=location.href.split('#')[0].split('?')[0]+'?mesure=375';document.body.appendChild(f);
 setTimeout(function(){if(!fait){B['375 px']='NON VÉRIFIÉ (mesure non terminée dans le délai)';finir();}},30000);}
"""

# V2.1 (défauts d'EXP-010 à EXP-013) : les activités sont utilisées comme par un étudiant, avec les champs et les boutons de la page.
# Le moteur dit seulement ce qui doit arriver. BUDGET : temps virtuel (ms) ; DELAI : temps réel (s) au plus par page.
# Pendant ces essais, toutes les attentes de la page sont divisées par 8 (__v), dans le même ordre.
BUDGET, DELAI = 90000, 75
SONDE_ACTIONS = r"""var FIN='    return 0;\n}\n';
function jouer(src,N,R){var m=Socle.Moteur.creer(src,N,R),e,d=null;if(m.erreur)return{erreur:m.erreur};while((e=m.pas()))d=e;return{fin:d,erreur:d&&d.erreur};}
function retrait(l){return l.map(function(c){return c.replace(/^/gm,'    ')+'\n';}).join('');}
function remplir(c,ch){return c.replace(/\{(\w+)\}/g,function(t,n){var x=(ch||[]).filter(function(y){return y.nom===n;})[0];return x?String(x.valeur):t;});}
function ou(h){var s=h.closest('[id]');return s?'#'+s.id:'?';}
function attendre(ms){return new Promise(function(r){setTimeout(r,ms);});}
async function jusqua(f,max){for(var t=0;t<max&&!f();t+=100)await attendre(100);return !!f();}
function utilisable(e){var b=e.getBoundingClientRect();return b.width>0&&b.height>0&&!e.disabled&&!e.readOnly&&getComputedStyle(e).visibility!=='hidden';}
function saisir(e,v){e.focus();e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return e.value===String(v);}
/* clique sur Valider et attend le verdict : { genre: 'ok' | 'error' | '' (aucun message), texte } */
async function verdict(h){var c=h.querySelector('[data-a=check]'),v=h.querySelector('.lx-verdict');if(!c||!utilisable(c))return{genre:'',texte:'bouton Valider absent ou inactif'};
 c.click();await jusqua(function(){return /is-(ok|error)/.test(v.className);},20000);var m=/is-(ok|error)/.exec(v.className);return{genre:m?m[1]:'',texte:v.textContent.trim().slice(0,160)};}
/* une activité : réponses fausses puis réponse de la correction, saisies dans la page. Renvoie les défauts (le premier explique un blocage). */
async function essayer(x){var h=x.hote,o=x.o,w=ou(h),D=[],faux=[],juste,mettre;
 if(o.cas){var ed=h.querySelector('textarea');mettre=function(v){return !!ed&&utilisable(ed)&&saisir(ed,v);};faux=[x.depart];juste=x.correction;}
 else if(o.appels){juste=x.correction.split('\n').map(function(s){return s.trim();}).filter(Boolean);
  mettre=function(l){h.querySelector('[data-a=clear]').click();
   return l.every(function(s){return o.appels.some(function(a,i){var m=/\{(\w+)\}/.exec(a.code),p=m?a.code.split(m[0]):[a.code],b=h.querySelector('[data-n="'+i+'"]');
    if(m?s.indexOf(p[0])!==0||s.slice(-p[1].length)!==p[1]:s!==a.code)return false;
    if(m&&!saisir(b.parentNode.querySelector('[data-v]'),s.slice(p[0].length,s.length-p[1].length).trim()))return false;
    if(!utilisable(b))return false;var n=h.querySelectorAll('.lx-prog .lx-x').length;b.click();return h.querySelectorAll('.lx-prog .lx-x').length===n+1;});});};
  faux=[[]].concat([juste.slice(0,-1)].concat(o.appels.map(function(a){return[remplir(a.code,o.champs)];})).filter(function(l){if(!l.length)return false;var r=jouer(o.avant+retrait(l)+(o.apres||FIN),o.notion,o.reglages);return r.erreur||o.verifier(r.fin,l).length;}).slice(0,1));}
 else{juste=String(o.reponse);faux=Object.keys(o.retours||{}).filter(function(v){return v!==juste;});if(!faux.length)faux=[/^-?\d+$/.test(juste)?String(+juste+1):juste+'x'];
  mettre=function(v){var c=[].filter.call(h.querySelectorAll('[name=r]'),utilisable);if(!c.length)return false;if(c[0].type!=='radio')return saisir(c[0],v);
   c=c.filter(function(e){return e.value===v;})[0];if(c)c.click();return !!c;};
  if(![].some.call(h.querySelectorAll('[name=r]'),utilisable))return[w+' : question sans champ de réponse utilisable (name="r") : impossible de répondre'];}
 for(var i=0;i<faux.length;i++){if(!mettre(faux[i]))continue;var f=await verdict(h),dit=o.appels&&!faux[i].length?'aucun appel':'« '+String(faux[i]).slice(0,40)+' »';
  if(f.genre==='ok')D.push(w+' : réponse fausse acceptée dans la page : '+dit);else if(!f.genre)D.push(w+' : « Valider » ne dit rien ('+dit+')');}
 if(!mettre(juste))D.push(w+' : la réponse de la correction ne peut pas être saisie avec les champs et les boutons de la page');
 else{var v=await verdict(h);if(v.genre!=='ok')D.push(w+' : la réponse de la correction n\u2019est pas acceptée dans la page : '+(v.texte||'aucun message'));}
 return D;}
/* un laboratoire : chaque opération, deux fois de suite. Si la structure change en mémoire avant apres, le dessin doit changer. */
function traits(z){return z?z.innerHTML.replace(/ (class|id|marker-end)="[^"]*"/g,''):'';}
function mots(z){return z.textContent.replace(/\s+/g,' ')+[].map.call(z.querySelectorAll('[aria-label]'),function(e){return e.getAttribute('aria-label');}).join('|');}
function dessiner(N,e){var d=document.createElement('div');d.style.cssText='position:absolute;visibility:hidden;width:600px';document.querySelector('.lx').appendChild(d);var v=N.vue(d,Socle.Pages);v.afficher(e);return{el:d,vue:v};}
function repos(e){return e&&Object.assign({},e,{changements:[],signal:''});}
async function laboratoire(x,E,A){var h=x.hote,o=x.o,N=o.notion,w=ou(h)+' : laboratoire : ',z=h.querySelector('.lx-viz-host'),prog=[],fige={};
 function etat(l){var r=jouer(o.avant+retrait(l)+FIN,N,o.reglages);if(!r.fin)r=jouer(o.avant+retrait(l)+(o.apres||FIN),N,o.reglages);return r.erreur?null:r.fin;}
 function structure(e){return JSON.stringify([e.appels[0].variables.filter(function(v){return v.champs;}).map(function(v){return[v.nom,v.champs];}),e.tas]);}
 function vu(){return traits(z)+traits(h.querySelector('.lx-state'));}
 var e0=etat([]);if(!e0)return;
 if(N.vue){var t=dessiner(N,repos(e0));if(mots(z).indexOf(mots(t.el))!==0)E.push(w+'le dessin de départ n\u2019est pas l\u2019état du programme avant apres (« '+mots(z).slice(0,60)+' » au lieu de « '+mots(t.el).slice(0,60)+' »)');t.el.remove();}
 for(var k=0;k<2;k++)for(var i=0;i<o.operations.length;i++){var op=o.operations[i],b=h.querySelector('[data-op="'+i+'"]'),fb=h.querySelector('.lx-feedback'),code=remplir(op.code,o.champs),avant=etat(prog),apres=etat(prog.concat(code)),d0=vu(),z0=traits(z);
  fb.textContent='';if(!utilisable(b)){E.push(w+'bouton « '+op.titre+' » inutilisable');return;}
  b.click();var fin=h.querySelector('[data-p=fin]');if(utilisable(fin))fin.click();
  if(!await jusqua(function(){return !b.disabled;},120000)){E.push(w+'l\u2019opération « '+op.titre+' » ne se termine pas');return;}
  await attendre(1100); /* fin des animations et retour à l'état précédent après un refus */
  if(!fb.textContent.trim())E.push(w+'l\u2019opération « '+op.titre+' » n\u2019affiche aucune explication');
  if(!apres)continue;
  if(structure(avant)!==structure(apres)){if(vu()===d0){E.push(w+'« '+op.titre+' » modifie la structure, mais rien ne change dans la page'+(o.apres?' (apres détruit-il la structure ?)':''));return;}
   if(traits(z)===z0&&!fige[i]){fige[i]=1;A.push(w+'« '+op.titre+' » modifie la structure, mais le dessin reste le même : seul l\u2019état chiffré change');}}
  prog.push(code);}}
/* vues : un dessin affiché qui ne change à aucune étape du programme n'apprend rien */
function vueInutile(x,z,src,A){var N=x.o.notion;if(!N||!N.vue||!z||!utilisable(z)||![].some.call(z.children,utilisable))return;
 if(!src){A.push(ou(x.hote)+' : vue de la notion affichée sans programme à montrer');return;}
 var t=dessiner(N,null),d0=mots(t.el),m=Socle.Moteur.creer(src,N,x.o.reglages),e,change=false;if(!m.erreur)while(!change&&(e=m.pas())){t.vue.afficher(e);change=mots(t.el)!==d0;}
 t.el.remove();if(!m.erreur&&!change)A.push(ou(x.hote)+' : la vue ne change à aucune étape du programme (« '+d0.trim().slice(0,50)+' ») : la retirer de cette activité');}
async function utiliser(E,A,B){__v=8;var n=0,S=[].slice.call(document.querySelectorAll('[data-etape]'));
 for(var i=0;i<S.length;i++){var s=S[i];location.hash='#'+s.id;await attendre(200);if(s.hidden){E.push('#'+s.id+' : section impossible à ouvrir');continue;}
  function dedans(x){return s.contains(x.hote);}
  __vu.sim.filter(dedans).forEach(function(x){vueInutile(x,x.hote.querySelector('.lx-ws-stack'),x.texte,A);});
  __vu.defi.filter(dedans).forEach(function(x){if(!x.o.cas&&!x.o.appels)vueInutile(x,x.hote.querySelector('.lx-chal-viz .lx-viz-host'),x.o.programme,A);});
  for(var x of __vu.labo.filter(dedans)){await laboratoire(x,E,A);n++;}
  for(var y of __vu.defi.filter(dedans)){if(!y.o.cas&&!y.o.appels||y.correction){E.push.apply(E,await essayer(y));n++;}}}
 B['activités essayées dans la page']=n;await attendre(1500);__v=1;}
/* parcours guidé, dans un cadre ouvert par sonde-parcours.html : carte, « Commencer », « Suivant » jusqu'au défi, défi, retour à la carte */
var GUIDE=/^guide/.test(window.name);
function dire(o){o.js=__err;top.postMessage({guide:o},'*');}
function choisir(b){b.focus();b.dispatchEvent(new Event('focus'));} /* une page sans fenêtre ne reçoit pas toujours focus */
async function guide(){__v=8;try{
 if(document.getElementById('carte')){await attendre(500);var l=[],n=0;
  function lire(){l=[].slice.call(document.querySelectorAll('nav[aria-label="Niveaux du cours"] button'));n=l.filter(function(b){return /terminé$/.test(b.textContent);}).length;return l.length&&(n===l.length||/en cours$/.test(l[n].textContent));}
  var fait=+window.name.slice(6)||0; /* guide:2 : deux niveaux réussis, que la carte doit finir d'animer */
  if(!await jusqua(function(){return lire()&&n>=fait;},15000))return dire({fin:true,bloque:'la carte ne montre pas le niveau suivant ouvert',n:n,sur:l.length});
  if(n===l.length)return dire({fin:true,n:n,sur:n});
  var action=function(){return document.querySelector('.ar-panel .ar-btn');};
  if(n+1<l.length){choisir(l[n+1]);await attendre(300);if(utilisable(action()))return dire({fin:true,bloque:'le niveau '+(n+2)+' est ouvert avant la réussite du niveau '+(n+1),n:n,sur:l.length});lire();}
  choisir(l[n]);await attendre(300);if(!utilisable(action()))return dire({fin:true,bloque:'le niveau '+(n+1)+' ne s\u2019ouvre pas depuis la carte',n:n,sur:l.length});
  dire({n:n,sur:l.length});action().click();return;}
 var sec=function(){return document.querySelector('[data-etape]:not([hidden])');};
 for(var k=0;k<60&&sec().getAttribute('data-etape')!=='defi';k++){var s=document.querySelector('.lx-pager-next');if(!s)break;s.click();await attendre(200);}
 var d=sec();if(d.getAttribute('data-etape')!=='defi')return dire({fin:true,bloque:'le défi ne s\u2019ouvre pas avec « Suivant »'});
 var x=__vu.defi.filter(function(y){return d.contains(y.hote);})[0];if(!x)return dire({fin:true,bloque:'défi non monté'});
 var D=await essayer(x),ici='chapitre « '+document.querySelector('[data-chapitre]').getAttribute('data-chapitre')+' » : ';
 if(!await jusqua(function(){return document.querySelector('.lx-win a.lx-btn--primary');},5000))return dire({fin:true,bloque:ici+(D[0]||'aucun écran de réussite')});
 window.name='guide:'+((+window.name.slice(6)||0)+1);document.querySelector('.lx-win a.lx-btn--primary').click();
}catch(e){dire({fin:true,bloque:'la sonde du parcours a échoué : '+e.message});}}
"""
PAGE_PARCOURS = r"""<!DOCTYPE html><meta charset="utf-8"><title>Parcours guidé</title><iframe name="guide" src="index.html" style="width:1280px;height:850px;border:0"></iframe><script>
(function(){var vu={n:0,sur:0},js=[],fini=false;
function clore(b){if(fini)return;fini=true;var E=js.map(function(m){return 'JavaScript : '+m;});if(b)E.push('bloqué au niveau '+(vu.n+1)+(vu.sur?' sur '+vu.sur:'')+' : '+b);
 document.querySelector('iframe').remove();document.documentElement.setAttribute('data-sonde',JSON.stringify({erreurs:E,avertis:[],bilan:{'niveaux réussis depuis la carte':vu.n+' sur '+vu.sur}}));}
addEventListener('message',function(ev){var g=ev.data&&ev.data.guide;if(!g)return;js=js.concat(g.js||[]);if(g.sur!==undefined)vu=g;if(g.fin)clore(g.bloque);});
setTimeout(function(){clore('parcours non terminé dans le délai');},80000);})();</script>
"""

# Sondes injectées dans la copie temporaire. Elles relèvent les erreurs JavaScript, notent ce que les pages montent,
# puis rejouent dans le moteur les programmes des activités et comparent avec les sorties vérifiées par GCC.
SONDE_DEBUT = r"""window.__err=[];addEventListener('error',function(e){__err.push((e.message||'ressource introuvable : '+(e.target&&(e.target.src||e.target.href)))+(e.lineno?' (ligne '+e.lineno+')':''));},true);
(function(c){console.error=function(){__err.push('console.error : '+[].map.call(arguments,String).join(' '));c.apply(console,arguments);};})(console.error);window.__vu={labo:[],defi:[],sim:[]};window.__v=1;(function(s){window.setTimeout=function(f,ms){return s.call(window,f,(ms||0)/__v);};})(window.setTimeout);"""
SONDE_MILIEU = r"""(function(){function e(o,k,l){var f=o[k];o[k]=function(h,p){var x={hote:h,o:p};if(k==='mount'&&o===Socle.Simulateur){var pre=p&&p.code===undefined&&h.querySelector('pre[data-fichier]');x.source=pre&&(pre.getAttribute('data-source')||'').replace(/^(\.\.\/)+/,'');x.texte=pre?pre.textContent:p&&p.code;}if(o===Socle.Defi){var dp=h.querySelector('pre[data-depart]'),co=h.querySelector('.lx-correction pre');x.depart=dp&&dp.textContent;x.correction=co&&co.textContent;}
__vu[l].push(x);return f.apply(this,arguments);};}e(Socle.Labo,'mount','labo');e(Socle.Defi,'mount','defi');e(Socle.Simulateur,'mount','sim');})();"""
SONDE_FIN = SONDE_FONCTIONS + SONDE_ACTIONS + r"""if(MESURE)addEventListener('load',function(){setTimeout(mesure375,300);});else if(GUIDE)addEventListener('load',function(){setTimeout(guide,300);});else addEventListener('load',function(){setTimeout(async function(){var E=[],A=[],B={};
function nl(t){return String(t).replace(/\r\n/g,'\n').split('\n').map(function(l){return l.replace(/\s+$/,'');}).join('\n').replace(/^\n+|\n+$/g,'');}
function grave(r){return r.erreur&&(r.erreur.genre==='syntaxe'||r.erreur.genre==='non-pris-en-charge');}
function msg(r){return r.erreur?r.erreur.genre+', ligne '+r.erreur.ligne+' : '+r.erreur.message:'';}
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
  if(o.cas.length<2)A.push(w+' : un seul cas : une réponse écrite en dur passerait');
  exigences(w,o,txt,x.hote,E,A);}
 else if(o.appels){if(!corr){E.push(w+' : correction sans code');return;}
  var l=txt.split('\n').filter(function(s){return s.trim();});r=jouer(o.avant+retrait(l)+(o.apres||FIN),o.notion);
  if(r.erreur)E.push(w+' : la correction échoue dans la simulation ('+msg(r)+')');else if(o.verifier(r.fin,l).length)E.push(w+' : la correction ne satisfait pas verifier : '+o.verifier(r.fin,l).join(' '));
  if(o.max&&l.length>o.max)E.push(w+' : la correction utilise '+l.length+' lignes pour max '+o.max);
  var r0=jouer(o.avant+(o.apres||FIN),o.notion);if(!r0.erreur&&!o.verifier(r0.fin,[]).length)E.push(w+' : l\u2019état de départ satisfait déjà verifier');}
 else{if(o.reponse===undefined)E.push(w+' : question sans reponse');if(o.programme){r=jouer(o.programme,o.notion);if(r.erreur)E.push(w+' : programme de la question refusé ('+msg(r)+')');}}});
var cachees=[].slice.call(document.querySelectorAll('[data-etape][hidden]'));cachees.forEach(function(s){s.hidden=false;});
[].forEach.call(document.querySelectorAll('svg[role=img]'),function(s){var b=s.getBoundingClientRect();if(b.width<1||b.height<1)E.push(ou(s)+' : figure SVG invisible (taille nulle)');});
B['avertissements de figures']=figures(A);
cachees.forEach(function(s){s.hidden=true;});
B.figures=document.querySelectorAll('svg[role=img]').length;
var dfi=document.querySelector('[data-etape=defi]');if(dfi&&!vu.defi.some(function(x){return dfi.contains(x.hote);}))E.push('#'+dfi.id+' : le défi du chapitre n\u2019est pas monté (Socle.Defi.mount)');
await utiliser(E,A,B);
}}catch(err){E.push('la sonde a échoué : '+err.message);}
mobile(E,A,B,function(){B['erreurs JavaScript']=__err.length;E=__err.map(function(m){return 'JavaScript : '+m;}).concat(E);
document.documentElement.setAttribute('data-sonde',JSON.stringify({erreurs:E,avertis:A,bilan:B}));});},300);});"""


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
