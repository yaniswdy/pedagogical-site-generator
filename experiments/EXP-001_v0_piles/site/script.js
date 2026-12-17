/* =========================================================
   Scripts du cours « Les piles »
   - coloration syntaxique minimale (Python, C, Java)
   - bouton « Copier » sur les blocs de code
   - simulateur de pile
   - démonstrateur d'évaluation postfixée
   - vérificateur de parenthésage
   - quiz
   Aucune dépendance externe : le site fonctionne hors ligne.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Utilitaires ---------- */

  function echapper(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function el(tag, classes, texte) {
    const e = document.createElement(tag);
    if (classes) e.className = classes;
    if (texte !== undefined) e.textContent = texte;
    return e;
  }

  /* ---------- Coloration syntaxique ---------- */

  const MOTS_CLES = {
    python: new Set(("False None True and as assert break class continue def del elif else except " +
      "finally for from global if import in is lambda nonlocal not or pass raise return try while with yield").split(" ")),
    c: new Set(("break case const continue default do else enum extern for goto if return sizeof static " +
      "struct switch typedef union while NULL true false").split(" ")),
    java: new Set(("abstract break case catch class continue default do else extends final finally for if " +
      "implements import new null private protected public return static throw throws try var void while true false").split(" "))
  };

  const TYPES = {
    python: new Set("int float str bool list dict set tuple len range print isinstance reversed enumerate iter next super object Exception ValueError IndexError".split(" ")),
    c: new Set("int char void bool float double long short unsigned size_t FILE Pile PileDyn PileChainee Maillon".split(" ")),
    java: new Set("int char boolean void String Integer Deque ArrayDeque Stack System".split(" "))
  };

  const MOTIFS = {
    python: /(#[^\n]*)|("""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g,
    c: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(#\s*\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g,
    java: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g
  };

  function colorier(code, langage) {
    const motif = MOTIFS[langage];
    if (!motif) return echapper(code);
    const kw = MOTS_CLES[langage], types = TYPES[langage];
    motif.lastIndex = 0;
    let sortie = "", dernier = 0, m;
    const span = (cls, t) => '<span class="tok-' + cls + '">' + echapper(t) + "</span>";
    while ((m = motif.exec(code)) !== null) {
      sortie += echapper(code.slice(dernier, m.index));
      const t = m[0];
      if (m[1]) sortie += span("com", t);
      else if (m[2]) sortie += span("str", t);
      else if (m[3]) sortie += span("pre", t);
      else if (m[4]) sortie += span("num", t);
      else if (kw.has(t)) sortie += span("kw", t);
      else if (types.has(t)) sortie += span("type", t);
      else if (/^\s*\(/.test(code.slice(motif.lastIndex, motif.lastIndex + 3))) sortie += span("fn", t);
      else sortie += echapper(t);
      dernier = motif.lastIndex;
    }
    return sortie + echapper(code.slice(dernier));
  }

  const NOMS_LANGAGES = { python: "Python", c: "C", java: "Java", console: "Sortie", texte: "Pseudo-code" };

  function preparerBlocsCode() {
    document.querySelectorAll("pre > code[data-lang]").forEach(function (code) {
      const langage = code.dataset.lang;
      const pre = code.parentElement;
      // Retire l'indentation commune et les lignes vides de début/fin
      let texte = code.textContent.replace(/^\n+|\s+$/g, "");
      const lignes = texte.split("\n");
      const indent = Math.min.apply(null, lignes.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
      texte = lignes.map(l => l.slice(indent)).join("\n");
      code.innerHTML = colorier(texte, langage);
      if (langage === "console") pre.classList.add("sortie-console");

      const enveloppe = el("div", "bloc-code");
      pre.parentNode.insertBefore(enveloppe, pre);
      enveloppe.appendChild(pre);
      enveloppe.appendChild(el("span", "langage", NOMS_LANGAGES[langage] || langage));
      if (langage !== "console") {
        const bouton = el("button", "copier", "Copier");
        bouton.type = "button";
        bouton.addEventListener("click", function () {
          const fin = () => { bouton.textContent = "Copié ✓"; setTimeout(() => (bouton.textContent = "Copier"), 1500); };
          if (navigator.clipboard) navigator.clipboard.writeText(texte).then(fin, fin);
          else fin();
        });
        enveloppe.appendChild(bouton);
      }
    });
  }

  /* ---------- Rendu d'une pile (composant .pile) ---------- */

  // elements : tableau, le dernier élément est le sommet
  function dessinerPile(conteneur, elements, options) {
    options = options || {};
    conteneur.innerHTML = "";
    conteneur.classList.toggle("vide", elements.length === 0);
    for (let i = elements.length - 1; i >= 0; i--) {
      const c = el("div", "cellule", String(elements[i]));
      if (i === elements.length - 1) {
        c.classList.add("sommet");
        if (options.animer) c.classList.add("entre");
      }
      conteneur.appendChild(c);
    }
  }

  /* ---------- Simulateur de pile ---------- */

  function initSimulateur() {
    const racine = document.getElementById("simulateur");
    if (!racine) return;
    const CAPACITE = 8;
    const champ = racine.querySelector("#simu-valeur");
    const vuePile = racine.querySelector(".pile");
    const journal = racine.querySelector(".journal");
    const infos = racine.querySelector(".infos-pile");
    let pile = [];
    let compteur = 1;

    function noter(texte, classe) {
      const li = el("li", classe || "", texte);
      journal.appendChild(li);
      journal.scrollTop = journal.scrollHeight;
    }
    function majInfos() {
      infos.textContent = "taille = " + pile.length + " / capacité " + CAPACITE;
    }

    racine.addEventListener("click", function (e) {
      const b = e.target.closest("button[data-op]");
      if (!b) return;
      const op = b.dataset.op;
      if (op === "empiler") {
        let v = champ.value.trim();
        if (v === "") v = String(compteur);
        if (pile.length >= CAPACITE) {
          noter("empiler(" + v + ") → erreur : pile pleine (débordement)", "erreur");
          return;
        }
        pile.push(v);
        compteur++;
        champ.value = "";
        dessinerPile(vuePile, pile, { animer: true });
        noter("empiler(" + v + ")");
      } else if (op === "depiler") {
        if (pile.length === 0) { noter("dépiler() → erreur : pile vide", "erreur"); return; }
        const haut = vuePile.querySelector(".sommet");
        const v = pile.pop();
        noter("dépiler() → " + v, "info");
        if (haut) {
          haut.classList.add("sort");
          setTimeout(() => dessinerPile(vuePile, pile), 230);
        } else dessinerPile(vuePile, pile);
      } else if (op === "sommet") {
        if (pile.length === 0) noter("sommet() → erreur : pile vide", "erreur");
        else noter("sommet() → " + pile[pile.length - 1], "info");
      } else if (op === "est_vide") {
        noter("est_vide() → " + (pile.length === 0 ? "Vrai" : "Faux"), "info");
      } else if (op === "reinit") {
        pile = []; compteur = 1; journal.innerHTML = "";
        dessinerPile(vuePile, pile);
        noter("p ← pile_vide()");
      }
      majInfos();
    });
    champ.addEventListener("keydown", function (e) {
      if (e.key === "Enter") racine.querySelector('button[data-op="empiler"]').click();
    });
    dessinerPile(vuePile, pile);
    noter("p ← pile_vide()");
    majInfos();
  }

  /* ---------- Démonstrateur : évaluation postfixée ---------- */

  function initPostfixe() {
    const racine = document.getElementById("demo-postfixe");
    if (!racine) return;
    const champ = racine.querySelector("input");
    const vueJetons = racine.querySelector(".jetons");
    const vuePile = racine.querySelector(".pile");
    const msg = racine.querySelector(".message");
    const btnPas = racine.querySelector('[data-action="pas"]');
    const btnTout = racine.querySelector('[data-action="tout"]');
    const OPS = {
      "+": (a, b) => a + b,
      "-": (a, b) => a - b,
      "*": (a, b) => a * b,
      "/": (a, b) => a / b
    };
    let jetons = [], i = 0, pile = [], fini = false;

    function arrondir(x) { return Math.round(x * 1e6) / 1e6; }

    function dessinerJetons() {
      vueJetons.innerHTML = "";
      jetons.forEach(function (j, k) {
        const s = el("span", "jeton", j);
        if (k < i) s.classList.add("fait");
        if (k === i && !fini) s.classList.add("courant");
        vueJetons.appendChild(s);
      });
    }
    function afficher(texte, type) {
      msg.textContent = texte;
      msg.className = "message " + (type || "neutre");
    }
    function terminer(texte, type) {
      fini = true;
      btnPas.disabled = btnTout.disabled = true;
      afficher(texte, type);
      dessinerJetons();
    }
    function reinit() {
      jetons = champ.value.trim().split(/\s+/).filter(Boolean);
      i = 0; pile = []; fini = false;
      btnPas.disabled = btnTout.disabled = false;
      dessinerPile(vuePile, pile);
      dessinerJetons();
      afficher("Pile vide. Cliquez sur « Pas suivant » pour lire le premier jeton.");
    }
    function pas() {
      if (fini) return;
      if (i >= jetons.length) {
        if (pile.length === 1) terminer("Fin de l'expression : la pile contient un seul élément, le résultat est " + pile[0] + ".", "ok");
        else if (pile.length === 0) terminer("Expression vide.", "ko");
        else terminer("Erreur : il reste " + pile.length + " éléments dans la pile — il manque des opérateurs.", "ko");
        return;
      }
      const j = jetons[i];
      if (OPS[j]) {
        if (pile.length < 2) {
          terminer("Erreur : l'opérateur « " + j + " » a besoin de deux opérandes, la pile n'en contient que " + pile.length + ".", "ko");
          return;
        }
        const b = pile.pop(), a = pile.pop();
        if (j === "/" && b === 0) { terminer("Erreur : division par zéro.", "ko"); return; }
        const r = arrondir(OPS[j](a, b));
        pile.push(r);
        afficher("Opérateur « " + j + " » : on dépile " + b + " (opérande droit) puis " + a + " (opérande gauche), on calcule " + a + " " + j + " " + b + " = " + r + " et on empile le résultat.");
      } else {
        const v = Number(j);
        if (Number.isNaN(v)) { terminer("Erreur : jeton « " + j + " » non reconnu.", "ko"); return; }
        pile.push(v);
        afficher("Nombre " + v + " : on l'empile.");
      }
      i++;
      dessinerPile(vuePile, pile, { animer: true });
      dessinerJetons();
      if (i >= jetons.length) btnPas.textContent = "Conclure";
    }

    btnPas.addEventListener("click", pas);
    btnTout.addEventListener("click", function () { while (!fini) pas(); });
    racine.querySelector('[data-action="reinit"]').addEventListener("click", function () {
      btnPas.textContent = "Pas suivant"; reinit();
    });
    champ.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { btnPas.textContent = "Pas suivant"; reinit(); }
    });
    reinit();
  }

  /* ---------- Vérificateur de parenthésage ---------- */

  function initParentheses() {
    const racine = document.getElementById("demo-parentheses");
    if (!racine) return;
    const champ = racine.querySelector("input");
    const sortie = racine.querySelector(".trace");
    const msg = racine.querySelector(".message");
    const PAIRES = { ")": "(", "]": "[", "}": "{" };

    function analyser() {
      const texte = champ.value;
      const pile = [];
      const lignes = [];
      let verdict = null;
      for (let k = 0; k < texte.length && verdict === null; k++) {
        const c = texte[k];
        let action;
        if ("([{".includes(c)) {
          pile.push(c);
          action = "ouvrante : on l'empile";
        } else if (PAIRES[c]) {
          if (pile.length === 0) {
            action = "fermante, mais pile vide";
            verdict = "Mal parenthésé : « " + c + " » en position " + k + " ne ferme rien.";
          } else {
            const o = pile.pop();
            if (o !== PAIRES[c]) {
              action = "fermante : on dépile « " + o + " » qui ne correspond pas";
              verdict = "Mal parenthésé : « " + o + " » est fermé par « " + c + " » (position " + k + ").";
            } else action = "fermante : on dépile « " + o + " », correspondance OK";
          }
        } else continue; // les autres caractères sont ignorés
        lignes.push([k, c, action, pile.join(" ") || "∅"]);
      }
      if (verdict === null) {
        verdict = pile.length === 0
          ? "Bien parenthésé : la pile est vide à la fin."
          : "Mal parenthésé : il reste " + pile.length + " ouvrante(s) non fermée(s) : " + pile.join(" ");
      }
      let html = "<table><thead><tr><th>Position</th><th>Caractère</th><th>Action</th><th>Pile (fond → sommet)</th></tr></thead><tbody>";
      lignes.forEach(function (l) {
        html += "<tr><td class='centre'>" + l[0] + "</td><td class='centre'><code>" + echapper(l[1]) +
          "</code></td><td>" + echapper(l[2]) + "</td><td><code>" + echapper(l[3]) + "</code></td></tr>";
      });
      html += "</tbody></table>";
      sortie.innerHTML = lignes.length ? html : "<p><em>Aucun délimiteur dans le texte.</em></p>";
      msg.textContent = verdict;
      msg.className = "message " + (verdict.startsWith("Bien") ? "ok" : "ko");
    }
    racine.querySelector("button").addEventListener("click", analyser);
    champ.addEventListener("keydown", function (e) { if (e.key === "Enter") analyser(); });
    analyser();
  }

  /* ---------- Quiz ---------- */

  function initQuiz() {
    document.querySelectorAll(".quiz").forEach(function (q) {
      const bonne = q.dataset.reponse;
      const retour = q.querySelector(".retour");
      q.querySelectorAll("button.choix").forEach(function (b) {
        b.type = "button";
        b.addEventListener("click", function () {
          q.querySelectorAll("button.choix").forEach(x => x.classList.remove("bon", "mauvais"));
          const juste = b.dataset.choix === bonne;
          b.classList.add(juste ? "bon" : "mauvais");
          if (juste) q.querySelector('[data-choix="' + bonne + '"]').classList.add("bon");
          retour.innerHTML = (juste ? "<span class='ok'>✔ Bonne réponse.</span> " : "<span class='ko'>✘ Ce n'est pas la bonne réponse, réessayez.</span> ") +
            (juste ? retour.dataset.explication : "");
          retour.classList.add("visible");
        });
      });
    });
  }

  /* ---------- Exercices : tout ouvrir / fermer ---------- */

  function initFiltres() {
    document.querySelectorAll("[data-details]").forEach(function (b) {
      b.addEventListener("click", function () {
        const cible = b.dataset.details; // "indice", "corrige" ou "aucun"
        document.querySelectorAll("details.indice, details.corrige").forEach(function (d) {
          d.open = cible !== "aucun" && d.classList.contains(cible);
        });
      });
    });
  }

  /* ---------- Lien actif dans la navigation ---------- */

  function marquerLienActif() {
    const page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav.principale a").forEach(function (a) {
      if (a.getAttribute("href") === page) a.classList.add("actif");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    preparerBlocsCode();
    marquerLienActif();
    initSimulateur();
    initPostfixe();
    initParentheses();
    initQuiz();
    initFiltres();
  });
})();
