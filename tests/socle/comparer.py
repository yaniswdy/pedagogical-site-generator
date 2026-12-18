"""Compare le socle au prototype Claude Design, pixel par pixel, dans Edge sans interface.

Socle : demo.html ouvert en file://, réseau bloqué. Prototype : export original, polices Google en ligne.
Usage : python tests/socle/comparer.py <dossier de sortie hors du dépôt>
"""
import base64, pathlib, shutil, struct, subprocess, sys, time, zipfile, zlib

ICI = pathlib.Path(__file__).resolve().parent
ZIP = ICI.parents[1] / "documentation/conception-artistique/export-original/design-system-archipel.zip"
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
POLICES = ("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;"
           "0,8..60,600;1,8..60,400&family=JetBrains+Mono:wght@400;500;600&family=Jacquard+24&family=Pixelify+Sans:wght@400;600"
           "&family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap")
FIGE = "*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}"  # comme demo.html?fige
CARTE = "document.body.style.background='#0b0a0c';PileMap.Archipel.mount(root,{fond:FOND,atlas:ATLAS,%s})"
MOBILE = "root.style.cssText='position:relative;width:390px;height:844px';" + CARTE % "mobile:true"
L = "PileMap.Lesson."
ECRANS = {  # écran : (largeur, hauteur, montage dans le prototype)
    "carte": (1440, 900, CARTE % "demo:true,mobile:false"),
    "carte-mobile": (500, 900, MOBILE),
    "cours-clair": (1440, 3600, L + "mountCourse(root,{theme:'clair'})"),
    "cours-sombre": (600, 5200, L + "mountCourse(root,{theme:'sombre'})"),
    "laboratoire": (1440, 900, L + "mountLab(root,{theme:'sombre'})"),
    "code": (1440, 1000, L + "mountEditor(root,{theme:'sombre',autostep:5})"),
    "defi": (1440, 900, L + "mountChallenge(root,{theme:'clair'})"),
    "reussite": (1440, 1100, L + "mountChallenge(root,{theme:'sombre',solved:true})"),
    "kit": (1200, 700, L + "mountKit(root,{theme:'clair'})"),
}


def capturer(url, png, larg, haut, hors_ligne):
    profil = png.parent / ("profil-" + png.stem)
    png.unlink(missing_ok=True)
    cmd = [EDGE, "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", "--force-prefers-reduced-motion",
           f"--user-data-dir={profil}", f"--window-size={larg},{haut}", "--virtual-time-budget=20000", f"--screenshot={png}"]
    if hors_ligne:
        cmd.append("--host-resolver-rules=MAP * ~NOTFOUND")
    subprocess.run(cmd + [url], capture_output=True, timeout=90)
    for _ in range(60):  # Edge rend parfois la main avant d'avoir écrit la capture
        if png.exists() and png.stat().st_size:
            break
        time.sleep(0.5)
    else:
        sys.exit(f"Capture absente : {png.name}")
    time.sleep(1)
    shutil.rmtree(profil, ignore_errors=True)


def pixels(png):
    d, i, idat = png.read_bytes(), 8, b""
    while i < len(d):
        n, typ = struct.unpack(">I4s", d[i:i + 8])
        if typ == b"IHDR":
            l, h, prof, coul = struct.unpack(">IIBB", d[i + 8:i + 18])
        if typ == b"IDAT":
            idat += d[i + 8:i + 8 + n]
        i += n + 12
    assert prof == 8 and coul in (2, 6)
    o, brut, lignes = {2: 3, 6: 4}[coul], zlib.decompress(idat), []
    pas = l * o
    prec = bytearray(pas)
    for y in range(h):
        f, r = brut[y * (pas + 1)], bytearray(brut[y * (pas + 1) + 1:(y + 1) * (pas + 1)])
        for x in range(pas if f else 0):
            a, b, c = r[x - o] if x >= o else 0, prec[x], prec[x - o] if x >= o else 0
            if f == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                v = a if pa <= pb and pa <= pc else b if pb <= pc else c
            else:
                v = (a, b, (a + b) // 2)[f - 1]
            r[x] = (r[x] + v) & 255
        lignes.append(bytes(r))
        prec = r
    return l, h, o, lignes


def ecart(a, b):
    """Nombre de pixels différents et rectangle qui les contient."""
    (l, h, o, A), (l2, h2, o2, B) = pixels(a), pixels(b)
    if (l, h, o) != (l2, h2, o2):
        return l * h, "tailles différentes"
    pts = [(x, y) for y in range(h) if A[y] != B[y] for x in range(l) if A[y][x * o:x * o + o] != B[y][x * o:x * o + o]]
    if not pts:
        return 0, ""
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return len(pts), f"zone x {min(xs)}-{max(xs)}, y {min(ys)}-{max(ys)}"


def main(sortie):
    sortie.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(ZIP) as z:
        lire = lambda fin: next(z.read(n) for n in z.namelist() if n.endswith(fin))
        js, css = lire("components/bundle.js").decode(), lire("/tokens.css").decode() + lire("components/bundle.css").decode()
        img = {n: "data:image/png;base64," + base64.b64encode(lire(f"assets/Archipel/archipel-{n}.png")).decode() for n in ("fond", "atlas")}
    demo, ko = (ICI / "demo.html").as_uri(), 0
    for nom, (larg, haut, montage) in ECRANS.items():
        page = sortie / f"{nom}-prototype.html"
        page.write_text(f'<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><link rel="stylesheet" href="{POLICES}"><style>{css}</style>'
                        f'<style>html,body{{margin:0}}{FIGE}</style><div id="root"></div><script>{js}</script><script>var root=document.getElementById("root"),'
                        f'FOND="{img["fond"]}",ATLAS="{img["atlas"]}";{montage}</script>', encoding="utf-8")
        p, s = sortie / f"{nom}-prototype.png", sortie / f"{nom}-socle.png"
        capturer(page.as_uri(), p, larg, haut, False)
        capturer(f"{demo}?fige#{nom}", s, larg, haut, True)
        n, zone = ecart(p, s)
        ko += n > 0
        print(f"{nom:14} {larg}x{haut}  {'identique' if not n else f'{n} pixels différents ({100 * n / larg / haut:.2f} %), {zone}'}", flush=True)
    return ko


if __name__ == "__main__":
    sys.exit(1 if main(pathlib.Path(sys.argv[1]).resolve()) else 0)
