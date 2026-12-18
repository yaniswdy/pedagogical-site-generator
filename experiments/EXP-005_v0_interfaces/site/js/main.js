/* ==========================================================
   Les interfaces — scripts communs
   - coloration syntaxique Java (sans dépendance externe)
   - boutons « Copier » sur les blocs de code
   - table des matières générée à partir des <h2>
   - barre de progression de lecture
   - quiz à choix multiples
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. Coloration syntaxique ---------- */

  var KEYWORDS = [
    "abstract", "boolean", "break", "byte", "case", "catch", "char", "class",
    "continue", "default", "do", "double", "else", "enum", "extends", "final",
    "finally", "float", "for", "if", "implements", "import", "instanceof", "int",
    "interface", "long", "new", "null", "package", "private", "protected",
    "public", "record", "return", "sealed", "permits", "short", "static", "super",
    "switch", "this", "throw", "throws", "true", "false", "try", "var", "void",
    "while", "yield"
  ];

  var TOKEN_RE = new RegExp(
    "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)" +            // 1 : commentaires
    "|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])')" +   // 2 : chaînes et caractères
    "|(@[A-Za-z_]\\w*)" +                                  // 3 : annotations
    "|\\b(\\d+(?:\\.\\d+)?[fFdDlL]?)\\b" +                 // 4 : nombres
    "|\\b(" + KEYWORDS.join("|") + ")\\b" +                // 5 : mots-clés
    "|\\b([A-Z][A-Za-z0-9_]*)\\b",                         // 6 : types (convention Java)
    "g"
  );

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(src) {
    var out = "";
    var last = 0;
    var m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(src)) !== null) {
      out += escapeHtml(src.slice(last, m.index));
      var cls = m[1] ? "com" : m[2] ? "str" : m[3] ? "ann" : m[4] ? "num" : m[5] ? "kw" : "type";
      out += '<span class="tok-' + cls + '">' + escapeHtml(m[0]) + "</span>";
      last = TOKEN_RE.lastIndex;
    }
    return out + escapeHtml(src.slice(last));
  }

  document.querySelectorAll("pre > code").forEach(function (code) {
    var lang = code.getAttribute("class") || "";
    if (lang.indexOf("no-hl") !== -1) return;
    code.innerHTML = highlight(code.textContent);
  });

  /* ---------- 2. Boutons « Copier » ---------- */

  document.querySelectorAll("pre").forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code || !navigator.clipboard) return;
    var btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "Copier";
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        btn.textContent = "Copié !";
        setTimeout(function () { btn.textContent = "Copier"; }, 1500);
      });
    });
    pre.appendChild(btn);
  });

  /* ---------- 3. Table des matières ---------- */

  function slugify(s) {
    return s.toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  var tocList = document.querySelector(".toc ol");
  var headings = Array.prototype.slice.call(document.querySelectorAll("main h2"));
  headings.forEach(function (h) {
    if (!h.id) h.id = slugify(h.textContent);
    if (tocList) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    }
  });

  /* ---------- 4. Progression de lecture + section courante ---------- */

  var bar = document.getElementById("progress");
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";

    if (tocList) {
      var current = null;
      headings.forEach(function (h) {
        if (h.getBoundingClientRect().top < 120) current = h.id;
      });
      tocList.querySelectorAll("a").forEach(function (a) {
        a.classList.toggle("current", a.getAttribute("href") === "#" + current);
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 5. Quiz ---------- */

  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var choices = quiz.querySelectorAll("button.choice");
    var feedback = quiz.querySelector(".feedback");
    choices.forEach(function (btn) {
      btn.type = "button";
      btn.addEventListener("click", function () {
        var ok = btn.hasAttribute("data-correct");
        choices.forEach(function (c) {
          c.disabled = true;
          if (c.hasAttribute("data-correct")) c.classList.add("right");
        });
        if (!ok) btn.classList.add("wrong");
        if (feedback) {
          feedback.innerHTML = (ok ? "<strong>✔ Bonne réponse.</strong> " : "<strong>✘ Pas tout à fait.</strong> ") +
            feedback.innerHTML;
          feedback.classList.add("show");
        }
      });
    });
  });

  /* ---------- 6. Bouton « tout déplier » pour les corrigés ---------- */

  var toggleAll = document.getElementById("toggle-solutions");
  if (toggleAll) {
    toggleAll.addEventListener("click", function () {
      var sols = document.querySelectorAll("details.solution");
      var anyClosed = Array.prototype.some.call(sols, function (d) { return !d.open; });
      sols.forEach(function (d) { d.open = anyClosed; });
      toggleAll.textContent = anyClosed ? "Masquer tous les corrigés" : "Afficher tous les corrigés";
    });
  }
})();
