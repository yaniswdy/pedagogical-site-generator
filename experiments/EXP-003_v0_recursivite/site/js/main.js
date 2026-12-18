/* =========================================================
   La récursivité — script commun à toutes les pages
   - navigation (menu latéral, sommaire de la page, pagination)
   - thème clair / sombre
   - coloration syntaxique (Python, C, OCaml) sans dépendance
   - bouton « copier » sur les blocs de code
   - filtres des exercices
   ========================================================= */

const PAGES = [
  { href: "index.html", titre: "Accueil", groupe: "Présentation" },
  { href: "introduction.html", titre: "1. Premiers pas", groupe: "Cours" },
  { href: "pile-appels.html", titre: "2. La pile d'appels", groupe: "Cours" },
  { href: "concevoir.html", titre: "3. Concevoir et prouver", groupe: "Cours" },
  { href: "formes.html", titre: "4. Formes de récursivité", groupe: "Cours" },
  { href: "complexite.html", titre: "5. Complexité et mémoïsation", groupe: "Cours" },
  { href: "structures.html", titre: "6. Structures récursives et diviser pour régner", groupe: "Cours" },
  { href: "backtracking.html", titre: "7. Retour sur trace", groupe: "Cours" },
  { href: "exercices.html", titre: "Exercices corrigés", groupe: "S'entraîner" },
  { href: "memo.html", titre: "Fiche mémo", groupe: "S'entraîner" },
];

/* ---------- Thème ---------- */
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch (e) { /* stockage indisponible */ }
  document.dispatchEvent(new CustomEvent("theme-change"));
}

/* ---------- Navigation ---------- */
function slug(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function construireNavigation() {
  const courant = decodeURIComponent(location.pathname.split("/").pop()) || "index.html";
  const sidebar = document.getElementById("sidebar");
  const indexCourant = PAGES.findIndex(p => p.href === courant);

  // Identifiants des titres h2 (pour le sommaire)
  const titres = [...document.querySelectorAll("main.contenu h2")];
  titres.forEach(h => { if (!h.id) h.id = slug(h.textContent); });

  if (sidebar) {
    const ul = document.createElement("ul");
    let groupe = null;
    PAGES.forEach((p, i) => {
      if (p.groupe !== groupe) {
        groupe = p.groupe;
        const g = document.createElement("li");
        g.className = "titre-groupe";
        g.textContent = groupe;
        ul.appendChild(g);
      }
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = p.href;
      a.className = "page" + (i === indexCourant ? " actif" : "");
      a.textContent = p.titre;
      li.appendChild(a);
      if (i === indexCourant && titres.length > 1) {
        const sous = document.createElement("ul");
        sous.className = "sous-sections";
        titres.forEach(h => {
          const sli = document.createElement("li");
          const sa = document.createElement("a");
          sa.href = "#" + h.id;
          sa.textContent = h.textContent;
          sa.dataset.cible = h.id;
          sli.appendChild(sa);
          sous.appendChild(sli);
        });
        li.appendChild(sous);
      }
      ul.appendChild(li);
    });
    sidebar.appendChild(ul);

    // Surligne la section visible
    if ("IntersectionObserver" in window && titres.length > 1) {
      const liens = sidebar.querySelectorAll(".sous-sections a");
      const obs = new IntersectionObserver(entrees => {
        entrees.forEach(e => {
          if (e.isIntersecting) {
            liens.forEach(l => l.classList.toggle("visible", l.dataset.cible === e.target.id));
          }
        });
      }, { rootMargin: "-60px 0px -70% 0px" });
      titres.forEach(h => obs.observe(h));
    }
  }

  // Pagination précédent / suivant
  const pag = document.getElementById("pagination");
  if (pag && indexCourant >= 0) {
    const prec = PAGES[indexCourant - 1];
    const suiv = PAGES[indexCourant + 1];
    pag.innerHTML =
      (prec ? `<a class="precedent" href="${prec.href}"><small>← Précédent</small>${prec.titre}</a>` : "<span></span>") +
      (suiv ? `<a class="suivant" href="${suiv.href}"><small>Suivant →</small>${suiv.titre}</a>` : "<span></span>");
  }

  // Menu mobile
  const bouton = document.getElementById("menu-toggle");
  if (bouton) {
    bouton.addEventListener("click", () => document.body.classList.toggle("menu-ouvert"));
    sidebar && sidebar.addEventListener("click", e => {
      if (e.target.tagName === "A") document.body.classList.remove("menu-ouvert");
    });
  }

  const theme = document.getElementById("theme-toggle");
  if (theme) {
    theme.addEventListener("click", () =>
      appliquerTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  }
}

/* ---------- Coloration syntaxique ---------- */
const LANGAGES = {
  python: {
    commentaire: "#.*$",
    chaine: `[fr]?"""[\\s\\S]*?"""|[fr]?'''[\\s\\S]*?'''|[fr]?"(?:\\\\.|[^"\\\\\\n])*"|[fr]?'(?:\\\\.|[^'\\\\\\n])*'`,
    motsCles: ["def", "return", "if", "elif", "else", "for", "while", "in", "not", "and", "or", "None",
      "True", "False", "import", "from", "class", "lambda", "pass", "break", "continue", "global",
      "nonlocal", "is", "yield", "with", "as", "assert", "raise", "try", "except", "finally", "del"],
    natives: ["print", "len", "range", "max", "min", "sum", "abs", "int", "str", "list", "dict", "set",
      "isinstance", "sorted", "reversed", "enumerate", "zip", "tuple", "bool", "float", "input", "type",
      "self", "map", "filter", "any", "all", "divmod", "pow", "super"],
  },
  c: {
    commentaire: "\\/\\/.*$|\\/\\*[\\s\\S]*?\\*\\/",
    chaine: `"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])'`,
    prepro: "^[ \\t]*#.*$",
    motsCles: ["int", "void", "return", "if", "else", "while", "for", "unsigned", "long", "char", "struct",
      "typedef", "const", "static", "double", "float", "bool", "NULL", "sizeof", "break", "continue", "do"],
    natives: ["printf", "malloc", "free", "scanf"],
  },
  ocaml: {
    commentaire: "\\(\\*[\\s\\S]*?\\*\\)",
    chaine: `"(?:\\\\.|[^"\\\\\\n])*"`,
    motsCles: ["let", "rec", "in", "match", "with", "if", "then", "else", "fun", "function", "type", "of",
      "and", "when", "begin", "end", "true", "false", "mod", "not", "failwith"],
    natives: ["print_int", "print_string", "print_newline", "List", "Printf"],
  },
};

function echapper(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function colorer(code, langage) {
  const L = LANGAGES[langage];
  if (!L) return echapper(code);
  const parties = [
    `(${L.commentaire})`,
    `(${L.chaine})`,
    `(${L.prepro || "(?!x)x"})`,
    `\\b(\\d+(?:\\.\\d+)?)\\b`,
    `\\b(${L.motsCles.join("|")})\\b`,
    `\\b([A-Za-z_][\\w']*)(?=\\s*\\()`,
    `\\b(${L.natives.join("|")})\\b`,
  ];
  const re = new RegExp(parties.join("|"), "gm");
  let sortie = "";
  let dernier = 0;
  let m;
  while ((m = re.exec(code)) !== null) {
    if (m[0].length === 0) { re.lastIndex++; continue; }
    sortie += echapper(code.slice(dernier, m.index));
    let classe;
    if (m[1] !== undefined) classe = "tok-com";
    else if (m[2] !== undefined) classe = "tok-str";
    else if (m[3] !== undefined) classe = "tok-pre";
    else if (m[4] !== undefined) classe = "tok-num";
    else if (m[5] !== undefined) classe = "tok-kw";
    else if (m[6] !== undefined) classe = L.natives.includes(m[6]) ? "tok-bi" : "tok-fn";
    else classe = "tok-bi";
    sortie += `<span class="${classe}">${echapper(m[0])}</span>`;
    dernier = m.index + m[0].length;
  }
  sortie += echapper(code.slice(dernier));
  return sortie;
}

function preparerBlocsCode() {
  document.querySelectorAll("pre > code[class*='lang-']").forEach(code => {
    const langage = (code.className.match(/lang-(\w+)/) || [])[1];
    const pre = code.parentElement;
    // Supprime l'éventuel saut de ligne initial / final
    const texte = code.textContent.replace(/^\n/, "").replace(/\s+$/, "");
    code.innerHTML = colorer(texte, langage);

    if (!pre.parentElement.classList.contains("bloc-code")) {
      const enveloppe = document.createElement("div");
      enveloppe.className = "bloc-code";
      pre.parentNode.insertBefore(enveloppe, pre);
      enveloppe.appendChild(pre);
    }
    const bloc = pre.parentElement;
    const noms = { python: "Python", c: "C", ocaml: "OCaml" };
    if (!bloc.querySelector(".etiquette")) {
      const etiquette = document.createElement("span");
      etiquette.className = "etiquette";
      etiquette.textContent = pre.dataset.titre || noms[langage] || langage;
      bloc.appendChild(etiquette);
    }
    const bouton = document.createElement("button");
    bouton.className = "btn-copier";
    bouton.type = "button";
    bouton.textContent = "Copier";
    bouton.addEventListener("click", () => {
      const fin = () => { bouton.textContent = "Copié ✓"; setTimeout(() => (bouton.textContent = "Copier"), 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(texte).then(fin, () => {});
      else {
        const zone = document.createElement("textarea");
        zone.value = texte; document.body.appendChild(zone); zone.select();
        try { document.execCommand("copy"); fin(); } catch (e) { /* ignore */ }
        zone.remove();
      }
    });
    bloc.appendChild(bouton);
  });
}

/* ---------- Filtres des exercices ---------- */
function preparerFiltres() {
  const zone = document.getElementById("filtres");
  if (!zone) return;
  const boutons = zone.querySelectorAll("button[data-niveau]");
  boutons.forEach(b => b.addEventListener("click", () => {
    boutons.forEach(x => x.classList.toggle("actif", x === b));
    const niveau = b.dataset.niveau;
    document.querySelectorAll(".exercice").forEach(ex => {
      ex.classList.toggle("masque", niveau !== "tous" && ex.dataset.niveau !== niveau);
    });
  }));
  const tout = document.getElementById("tout-deplier");
  if (tout) {
    let ouvert = false;
    tout.addEventListener("click", () => {
      ouvert = !ouvert;
      document.querySelectorAll("details.correction").forEach(d => (d.open = ouvert));
      tout.textContent = ouvert ? "Masquer toutes les corrections" : "Afficher toutes les corrections";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  construireNavigation();
  preparerBlocsCode();
  preparerFiltres();
});
