/* Arbre fractal : illustration d'une récursivité double (chapitre 1). */
(function () {
  const canvas = document.getElementById("fr-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const entrees = {
    profondeur: document.getElementById("fr-profondeur"),
    angle: document.getElementById("fr-angle"),
    rapport: document.getElementById("fr-rapport"),
  };
  const stat = document.getElementById("fr-stat");
  const LARGEUR = 760, HAUTEUR = 420;

  // Écran haute densité : on agrandit le tampon sans changer la taille affichée
  const ratioPixels = window.devicePixelRatio || 1;
  canvas.width = LARGEUR * ratioPixels;
  canvas.height = HAUTEUR * ratioPixels;
  ctx.scale(ratioPixels, ratioPixels);

  let segments = 0;

  /* Version JavaScript de la fonction récursive du cours.
     (x, y) : pied du tronc ; angle en radians ; profondeur restante. */
  function branche(x, y, longueur, angle, profondeur, profMax, ecart, rapport) {
    if (profondeur === 0) return;                       // cas de base
    const x2 = x + longueur * Math.cos(angle);
    const y2 = y - longueur * Math.sin(angle);
    const niveau = profMax - profondeur;                 // 0 pour le tronc
    ctx.strokeStyle = `hsl(${25 + niveau * 9}, ${55 + niveau * 2}%, ${32 + niveau * 3.2}%)`;
    ctx.lineWidth = Math.max(1, profondeur * 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    segments++;
    branche(x2, y2, longueur * rapport, angle + ecart, profondeur - 1, profMax, ecart, rapport);
    branche(x2, y2, longueur * rapport, angle - ecart, profondeur - 1, profMax, ecart, rapport);
  }

  function dessiner() {
    const p = Number(entrees.profondeur.value);
    const a = Number(entrees.angle.value);
    const r = Number(entrees.rapport.value) / 100;
    document.getElementById("fr-profondeur-val").textContent = p;
    document.getElementById("fr-angle-val").textContent = a + "°";
    document.getElementById("fr-rapport-val").textContent = r.toFixed(2).replace(".", ",");

    ctx.clearRect(0, 0, LARGEUR, HAUTEUR);
    ctx.lineCap = "round";
    segments = 0;
    // Longueur du tronc choisie pour que l'arbre tienne à peu près dans le cadre
    const tronc = (HAUTEUR - 30) * (1 - r) / (1 - Math.pow(r, Math.max(p, 1))) * 0.92;
    branche(LARGEUR / 2, HAUTEUR - 10, Math.min(tronc, 150), Math.PI / 2, p, p, a * Math.PI / 180, r);
    stat.innerHTML = `Appel initial <code>arbre(…, ${p})</code> : <strong>${segments}</strong> segment(s) dessiné(s) ` +
      `= 2<sup>${p}</sup> − 1, et <strong>${Math.pow(2, p + 1) - 1}</strong> appels de la fonction au total ` +
      `(y compris les ${Math.pow(2, p)} appels qui tombent sur le cas de base).`;
  }

  Object.values(entrees).forEach(e => e.addEventListener("input", dessiner));
  dessiner();
})();
