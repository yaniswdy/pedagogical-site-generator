/* ===================================================================== Direction C — L'Archipel des Piliers
   Modular map engine. Reusable art (background, islands, trees, landmarks) comes from two images:
   the background and an atlas. Everything that changes with the course (bridges and paths, level seals,
   numbers, states, marker, progress) is drawn here at runtime from data.                               */
(function () {
  'use strict';
  var PM = window.Socle || (window.Socle = {});
  var ATLAS = {"atlas":[512,532],"sprites":{"isle-landing-shallows":[0,0,480,94,0,0],"isle-landing":[0,95,480,94,0,0],"isle-landing-top":[0,190,480,94,0,0],"isle-citadel-shallows":[0,285,99,91,0,0],"isle-citadel":[100,285,99,91,0,0],"isle-citadel-top":[200,285,99,91,0,0],"isle-temple-shallows":[300,285,83,69,0,0],"isle-temple":[384,285,83,69,0,0],"isle-temple-top":[0,377,83,69,0,0],"isle-observatory-shallows":[84,377,92,67,0,0],"isle-observatory":[177,377,92,67,0,0],"isle-observatory-top":[270,377,92,67,0,0],"isle-archive-shallows":[363,377,73,58,0,0],"isle-archive":[437,377,73,58,0,0],"isle-archive-top":[0,447,73,58,0,0],"isle-gate-shallows":[74,447,60,51,0,0],"isle-gate":[135,447,60,51,0,0],"isle-gate-top":[196,447,60,51,0,0],"isle-shrine-shallows":[257,447,53,47,0,0],"isle-shrine":[311,447,53,47,0,0],"isle-shrine-top":[365,447,53,47,0,0],"sanctum":[419,447,34,34,3,30],"archive-ruins":[454,447,44,30,14,20],"temple":[0,506,26,26,2,22],"observatory":[27,506,32,22,15,14],"tree-r3":[60,506,20,20,8,17],"tree-r4":[81,506,20,20,8,17],"tree-r5":[102,506,20,20,8,17],"tree-r4b":[123,506,20,20,8,17],"cyp-9":[144,506,20,20,8,17],"cyp-11":[165,506,20,20,8,17],"pillar-2":[186,506,12,20,4,17],"pillar-3":[199,506,12,20,4,17],"pillar-4":[212,506,12,20,4,17],"gate":[225,506,22,20,4,17],"column":[248,506,8,18,2,15],"column-broken":[257,506,8,14,2,11],"boat":[266,506,18,14,2,12]},"islands":[{"type":"landing","x":0,"y":176,"w":480,"h":94,"trees":[[6,15,1],[15,17,5],[85,24,4],[105,27,3],[3,31,4],[13,32,1],[15,33,0],[104,37,2],[56,38,2],[46,39,0],[25,41,5],[27,42,3],[35,44,4],[26,45,2],[47,46,4],[88,46,3],[96,46,2],[95,47,0],[16,52,1],[67,53,3],[68,57,1],[81,58,1],[48,60,2],[58,61,2],[68,62,1],[35,63,5],[55,63,2],[70,63,1],[40,66,4],[34,68,0],[69,68,2],[73,69,3],[70,71,1],[76,74,4],[53,76,0],[83,76,0],[62,80,5]],"falls":[]},{"type":"archive","x":42,"y":129,"w":73,"h":58,"trees":[[53,11,2],[55,11,1],[57,12,0],[52,13,5],[40,14,0],[59,14,5],[48,15,2],[57,15,0],[39,16,4],[48,16,0],[59,16,3],[37,17,4],[28,18,2],[38,18,3],[44,18,5],[52,18,4],[33,19,1],[41,19,2],[53,19,3],[59,19,5],[60,19,5],[36,20,5],[43,20,2],[55,20,1],[61,20,0],[30,21,5],[38,21,3],[44,21,5],[50,21,4],[51,21,2],[52,21,3],[31,22,5],[36,22,5],[48,22,1],[55,22,1],[29,23,2],[34,23,4],[48,23,5],[51,23,1],[21,24,1],[23,24,1],[43,24,4],[45,24,2],[48,24,4],[22,25,1],[26,25,2],[35,25,0],[49,25,3],[18,26,0],[21,26,4],[43,26,5],[46,26,2],[50,26,3],[25,27,0],[36,27,5],[44,27,0],[16,28,0],[34,28,4],[50,28,0],[26,29,3],[32,29,5],[37,29,5],[43,29,2],[17,30,0],[29,30,2],[35,30,3],[42,30,1],[45,30,1],[46,30,0],[14,31,2],[25,31,4],[32,31,0],[39,31,1],[17,32,1],[24,32,5],[31,32,3],[36,32,0],[41,32,4],[47,32,1],[49,32,4],[14,33,1],[22,33,3],[26,33,3],[44,33,1],[45,33,5],[27,34,2],[33,34,4],[39,34,4],[46,34,1],[24,35,4],[25,35,3],[32,35,4],[33,35,2],[38,35,1],[18,36,3],[21,36,2],[24,36,4],[19,37,4],[28,37,0],[26,38,3],[22,39,2]],"falls":[]},{"type":"temple","x":108,"y":91,"w":83,"h":69,"trees":[[62,14,2],[63,16,3],[62,18,4],[58,19,0],[22,20,5],[39,20,2],[52,20,2],[58,20,2],[16,21,1],[19,21,5],[44,21,2],[56,21,2],[21,22,1],[27,22,1],[41,22,4],[59,22,0],[19,23,1],[36,23,0],[49,23,3],[62,23,1],[14,24,2],[29,24,0],[35,24,3],[49,24,0],[55,24,3],[62,24,0],[25,25,4],[31,25,4],[50,25,2],[15,26,3],[25,26,0],[14,27,4],[33,27,1],[34,27,5],[42,27,4],[53,27,5],[64,27,1],[66,27,2],[22,28,1],[28,28,3],[49,28,5],[61,28,3],[25,29,2],[26,29,1],[29,29,1],[33,29,1],[37,29,0],[13,30,2],[29,30,1],[45,30,4],[26,31,1],[32,31,5],[42,31,3],[26,32,2],[41,32,0],[59,32,3],[41,33,2],[41,33,3],[52,33,1],[25,34,4],[37,34,2],[30,35,5],[39,35,0],[43,35,3],[49,35,0],[53,35,2],[58,35,1],[28,36,3],[41,36,5],[54,36,5],[57,36,0],[46,37,4],[53,37,4],[56,37,5],[44,38,4],[41,39,0],[53,39,1],[36,41,5],[40,41,0],[54,41,0],[35,42,0],[46,42,4],[54,42,5],[37,43,1],[41,43,1],[50,43,4],[36,44,0],[41,44,4],[43,44,3],[47,44,0],[43,45,1],[46,45,4]],"falls":[]},{"type":"shrine","x":194,"y":143,"w":53,"h":47,"trees":[[19,11,4],[21,11,4],[18,12,4],[20,12,5],[26,12,5],[25,13,5],[15,14,3],[22,14,0],[17,15,4],[22,15,4],[23,15,2],[22,16,3],[26,16,3],[31,16,0],[15,17,4],[17,17,5],[21,17,5],[18,18,4],[28,18,5],[16,19,1],[18,19,1],[21,19,4],[29,19,1],[13,20,3],[18,20,3],[23,20,5],[26,20,0],[35,20,3],[37,20,1],[13,21,5],[15,21,0],[20,21,4],[23,21,2],[33,21,5],[38,21,3],[20,22,4],[22,22,0],[17,23,0],[18,23,1],[25,23,1],[29,23,1],[32,23,4],[36,23,5],[16,24,3],[31,24,2],[15,25,3],[21,25,4],[29,25,2],[30,25,3],[36,25,2],[18,26,5],[21,26,3],[26,26,5],[29,26,0],[30,26,0],[32,26,4],[20,27,4],[25,27,5],[30,27,4],[34,27,5],[30,28,0],[33,28,1],[39,28,1],[30,29,5],[38,29,5],[31,30,5]],"falls":[]},{"type":"observatory","x":232,"y":186,"w":92,"h":67,"trees":[[37,15,5],[44,15,3],[43,16,4],[33,17,5],[38,17,3],[38,18,3],[33,19,0],[36,19,4],[38,19,3],[31,20,2],[37,20,1],[44,20,0],[46,20,1],[29,21,1],[44,21,3],[53,21,3],[27,22,3],[42,22,4],[51,22,4],[26,23,2],[32,23,2],[39,23,0],[54,23,3],[35,24,2],[42,24,5],[52,24,5],[54,24,0],[37,25,5],[26,26,2],[39,26,3],[56,26,3],[27,27,4],[54,27,3],[52,28,1],[23,29,2],[29,29,0],[43,29,3],[24,30,4],[38,30,5],[51,30,4],[52,30,4],[66,30,3],[28,31,4],[37,31,2],[50,31,5],[51,31,4],[67,31,2],[34,32,2],[42,32,1],[60,32,5],[30,33,5],[42,33,1],[56,33,0],[69,33,1],[36,34,0],[43,34,0],[50,34,4],[54,34,4],[58,34,2],[66,34,5],[15,35,3],[50,35,2],[68,35,0],[71,35,0],[25,36,4],[39,36,1],[16,37,4],[32,37,4],[40,37,3],[51,37,4],[67,37,1],[24,38,3],[33,38,1],[46,38,0],[50,38,1],[58,38,3],[74,38,4],[24,39,0],[38,39,0],[45,39,1],[56,39,2],[71,39,2],[13,40,3],[40,40,3],[42,40,2],[55,40,4],[13,41,4],[21,41,4],[54,41,3],[63,41,0],[74,41,4],[20,42,2],[52,42,2],[63,42,5],[69,42,3],[59,43,3],[72,43,3],[26,44,5],[54,44,2],[62,44,1],[65,44,2],[74,44,0],[22,45,1],[74,45,3],[65,46,4],[67,46,2],[73,46,0],[57,47,1],[70,47,3],[58,49,3],[61,49,5],[63,49,4]],"falls":[]},{"type":"gate","x":285,"y":115,"w":60,"h":51,"trees":[[33,11,4],[37,11,0],[33,13,2],[41,13,2],[31,14,4],[33,14,0],[38,14,2],[30,15,5],[39,15,3],[43,15,2],[32,16,1],[40,16,0],[41,16,0],[45,16,3],[23,17,3],[35,17,4],[41,17,0],[43,17,3],[23,18,0],[29,18,1],[37,18,1],[15,19,4],[22,19,5],[31,19,3],[35,19,5],[36,19,5],[43,19,3],[23,20,1],[30,20,0],[31,20,2],[38,20,5],[18,21,2],[25,21,2],[33,21,3],[39,21,2],[43,21,2],[20,22,5],[23,22,4],[29,22,4],[34,22,4],[38,22,0],[16,23,3],[23,23,4],[29,23,1],[30,23,4],[33,23,2],[41,23,5],[15,24,0],[17,24,4],[23,24,3],[25,24,1],[33,24,2],[15,25,3],[18,25,4],[21,25,0],[28,25,5],[30,25,0],[15,26,3],[19,26,5],[24,26,4],[27,26,4],[33,26,2],[16,27,5],[25,27,2],[31,27,5],[34,27,4],[18,28,3],[24,28,4],[26,28,1],[31,28,5],[16,29,1],[21,29,4],[28,29,5],[19,30,0],[14,31,4],[17,31,5],[18,31,1],[31,31,1],[18,32,0],[21,32,3],[23,33,3],[30,33,3],[23,34,1]],"falls":[]},{"type":"citadel","x":330,"y":41,"w":99,"h":91,"trees":[[50,9,2],[44,10,4],[48,10,0],[50,11,2],[48,12,0],[56,12,5],[36,13,2],[58,14,3],[29,15,2],[58,15,5],[33,16,1],[50,16,2],[52,16,5],[49,17,0],[60,18,5],[26,19,0],[34,19,4],[45,20,2],[22,21,2],[29,21,4],[41,21,2],[44,21,4],[65,21,4],[58,22,2],[66,22,5],[27,23,5],[74,23,0],[39,24,0],[53,24,1],[25,25,0],[53,25,1],[64,25,0],[13,26,3],[42,26,2],[71,26,5],[27,27,1],[31,27,1],[37,27,3],[41,27,2],[76,27,4],[26,28,3],[43,28,5],[53,28,5],[72,28,2],[42,29,1],[33,30,5],[45,30,5],[75,30,0],[15,31,0],[28,31,5],[58,31,0],[75,31,1],[22,32,2],[45,32,2],[81,32,1],[40,33,5],[76,33,0],[38,34,1],[39,34,0],[50,34,0],[58,34,3],[21,35,2],[38,35,2],[69,35,3],[19,36,3],[22,36,5],[43,36,5],[46,36,4],[56,36,2],[73,36,1],[84,36,3],[27,37,2],[36,38,3],[51,38,4],[69,38,0],[83,38,1],[42,39,0],[77,39,0],[76,40,3],[46,41,0],[66,41,2],[70,42,4],[73,43,5]],"falls":[[22,40,34],[74,47,34]]}],"landmarks":[["boat",14,260],["column",31,214],["column-broken",57,210],["pillar-4",117,196],["pillar-3",89,194],["pillar-2",125,214],["archive-ruins",74,140],["temple",158,118],["pillar-3",227,164],["observatory",293,211],["gate",319,134],["sanctum",381,63]],"landmarkMeta":{"sanctum":{"beacon":[14,5]}}};
  var W = 480, H = 270, HORIZON = 36, PER = 36;

  /* where a level's seal sits on each island, and the landmarks that come with the island (offsets from the island's corner) */
  var SITES = {
    landing: { seal: [104, 28], props: [['boat', 14, 84], ['column', 31, 38], ['column-broken', 57, 34], ['pillar-4', 117, 20], ['pillar-3', 89, 18], ['pillar-2', 125, 38]] },
    archive: { seal: [40, 23], props: [['archive-ruins', 32, 11]] },
    temple: { seal: [38, 37], props: [['temple', 50, 27]] },
    shrine: { seal: [20, 17], props: [['pillar-3', 33, 21]] },
    observatory: { seal: [38, 26], props: [['observatory', 61, 25]] },
    gate: { seal: [21, 25], props: [['gate', 34, 19]] },
    citadel: { seal: [42, 17], props: [['sanctum', 51, 22]] }
  };
  /* one layout per number of levels: [island, level x, level y]. The first island always starts the path, the citadel
     always ends it, and nothing sits under the title (top left) or the preview (bottom right). */
  var START = [-12, 252], DEPART = ['landing', 104, 204], FIN = ['citadel', 372, 58];
  var TRONC = [['archive', 82, 152], ['temple', 146, 128]], SUITE = [['shrine', 214, 160], ['observatory', 270, 212], ['gate', 306, 140]];
  var LAYOUTS = {
    3: [DEPART, ['observatory', 214, 150], ['citadel', 356, 58]],
    4: [DEPART, ['temple', 160, 132], ['observatory', 262, 172], FIN],
    5: [DEPART, TRONC[1], ['observatory', 226, 190], SUITE[2], FIN],
    6: [DEPART].concat(TRONC, [['observatory', 232, 196], SUITE[2], FIN]),
    7: [DEPART].concat(TRONC, SUITE, [FIN]),
    8: [['landing', 44, 226], DEPART].concat(TRONC, SUITE, [FIN]),
    9: [['landing', 44, 226], DEPART].concat(TRONC, [['archive', 232, 90]], SUITE, [FIN]),
    10: [['landing', 44, 226], DEPART].concat(TRONC, [['archive', 230, 90], ['shrine', 290, 78]], SUITE, [FIN])
  };
  function layoutFor(n) {
    var L = LAYOUTS[n];
    if (!L) throw new Error('La carte accepte de 3 à 10 niveaux (reçu : ' + n + ').');
    var out = { start: START, nodes: [], islands: [], landmarks: [] };
    L.forEach(function (l, i) {
      out.nodes.push([l[1], l[2]]);
      if (l[0] === 'landing' && i) return; /* the large first island carries two levels */
      var site = SITES[l[0]], x = l[0] === 'landing' ? 0 : l[1] - site.seal[0], y = l[0] === 'landing' ? 176 : l[2] - site.seal[1];
      out.islands.push({ type: l[0], x: x, y: y, h: ATLAS.sprites['isle-' + l[0]][3] });
      site.props.forEach(function (p) { out.landmarks.push([p[0], x + p[1], y + p[2]]); });
    });
    return out;
  }

  var C = {
    ink: '#14100c', outline: '#1a1214',
    stone: ['#2a2420', '#4a3f36', '#7a6a56', '#a8957a', '#cdbb98', '#ecdcb8'],
    gold: '#ffd27a', gold2: '#fff1c2', goldDeep: '#a87a2a', amber: '#ffb54a',
    plank: ['#5e3a22', '#8a5a34', '#b07a46'], rope: '#2a1a10',
    foam: '#e6f3e4', glint: '#cfe6d0', glintWarm: '#f3cc98', leaf: '#c9cf72'
  };
  var FALLBACK = { done: '#7fbaa3', current: '#ffd27a', available: '#ecdcb8', locked: '#2c3a3e', 'on-map': '#f1e6cc', accent: '#e2b45a' };
  var STATE_LABEL = { done: 'Terminé', current: 'En cours', available: 'Disponible', locked: 'Verrouillé' };
  var TREE_VARIANTS = ['tree-r3', 'tree-r4', 'tree-r5', 'tree-r4b', 'cyp-9', 'cyp-11'];

  /* ---------------------------------------------------------- the explorer (refined, 16x16) */
  var HEAD = [
    '......oooo......',
    '....ooLLDDoo....',
    '...oLLLDDDDdo...',
    '..oLLDDDDDDDdo..',
    '.oLLDDDDDDDDDdo.',
    '.oLDDeeeeeeeDddo',
    '.oLDehhHHhhhhedo',
    '.oDDehHshhshhedo',
    '.oDDessssssssedo',
    '.oDDesEsssEssedo',
    '.oDDesEwssEwSedo',
    '.oDDersssssrSedo',
    '.odDeSssmmsSSedo',
    '..oddoSSSSSSodo.',
    '..oeddGYGooodo..',
    '...ooooggooooo..'
  ];
  var HEAD_COL = {
    o: '#1a1214', L: '#f3e6c2', D: '#d2bb8c', d: '#9c7f55', e: '#5e4a32',
    h: '#2a1a12', H: '#5a3826', s: '#ecb98e', S: '#c88660', E: '#1a1214', w: '#fff8e6',
    r: '#e3907c', m: '#8a3a2c', G: '#e2b45a', Y: '#fff1c2', g: '#a87a2a'
  };
  var ARROW = ['ooooooo', 'oYGGGgo', '.oGGgo.', '..oGo..', '...o...'];

  var DIGITS = {
    '0': ['010', '101', '101', '101', '010'], '1': ['010', '110', '010', '010', '111'],
    '2': ['110', '001', '010', '100', '111'], '3': ['110', '001', '010', '001', '110'],
    '4': ['101', '101', '111', '001', '001'], '5': ['111', '100', '110', '001', '110'],
    '6': ['011', '100', '110', '101', '010'], '7': ['111', '001', '010', '010', '010'],
    '8': ['010', '101', '010', '101', '010'], '9': ['010', '101', '011', '001', '110']
  };

  /* ---------------------------------------------------------- tiny helpers */
  function px(c, x, y, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), 1, 1); }
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); }
  function hash(n) { n = Math.sin(n * 127.1) * 43758.5453; return n - Math.floor(n); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hex(c) { var n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function luma(c) {
    var m = /^#([0-9a-f]{6})/i.exec(c), r, g, b;
    if (m) { var v = hex('#' + m[1]); r = v[0]; g = v[1]; b = v[2]; }
    else { m = /(\d+)\D+(\d+)\D+(\d+)/.exec(c || ''); if (!m) return 0.5; r = +m[1]; g = +m[2]; b = +m[3]; }
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  function catmull(pts, per) {
    var P = [pts[0]].concat(pts, [pts[pts.length - 1]]), out = [];
    for (var i = 1; i < P.length - 2; i++) {
      var p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
      for (var k = 0; k < per; k++) {
        var t = k / per, t2 = t * t, t3 = t2 * t, xy = [0, 0];
        for (var a = 0; a < 2; a++) xy[a] = 0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3);
        out.push({ x: xy[0], y: xy[1], seg: i - 1 });
      }
    }
    var L = P[P.length - 2]; out.push({ x: L[0], y: L[1], seg: P.length - 4 });
    return out;
  }
  function digits(c, str, x, y, col) {
    for (var i = 0; i < str.length; i++) {
      var g = DIGITS[str[i]];
      for (var r = 0; r < 5; r++) for (var q = 0; q < 3; q++) if (g[r][q] === '1') px(c, x + i * 4 + q, y + r, col);
    }
  }
  function sprite(c, rows, map, x, y, flip) {
    for (var r = 0; r < rows.length; r++) for (var q = 0; q < rows[r].length; q++) {
      var ch = rows[r][flip ? rows[r].length - 1 - q : q];
      if (ch !== '.' && map[ch]) px(c, x + q, y + r, map[ch]);
    }
  }
  function drawHead(c, x, y, flip) { sprite(c, HEAD, HEAD_COL, x, y, flip); }
  function drawArrow(c, cx, y) { sprite(c, ARROW, { o: C.outline, G: '#e2b45a', Y: C.gold2, g: C.goldDeep }, cx - 3, y); }
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /* ---------------------------------------------------------- level badges and seals */
  function seal(c, nx, ny, final) {
    var rx = final ? 10 : 8.5, ry = final ? 5.4 : 4.6;
    c.globalAlpha = 0.45; c.fillStyle = '#0a0e10';
    c.beginPath(); c.ellipse(nx + 1.5, ny + 1.8, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
    for (var j = -6; j <= 6; j++) for (var i = -11; i <= 11; i++) {
      var r = (i / rx) * (i / rx) + (j / ry) * (j / ry);
      if (r > 1) continue;
      var lam = 0.6 - i * 0.03 - j * 0.07 + (hash(i * 7 + j * 13) - 0.5) * 0.2, col;
      col = C.stone[clamp(Math.floor(lam * 4) + 2, 2, 5)];
      if (r > 0.55 && r < 0.72) col = final ? '#e2b45a' : C.stone[2];
      if (final && r > 0.55 && r < 0.72 && (i + j) % 3 === 0) col = C.goldDeep;
      if (r > 0.85) col = j > 0 ? C.stone[1] : C.stone[5];
      px(c, nx + i, ny + j, col);
    }
    for (var q = -Math.floor(rx); q <= Math.floor(rx); q++) px(c, nx + q, ny + Math.round(ry * Math.sqrt(Math.max(0, 1 - (q / rx) * (q / rx)))) + 1, C.stone[0]);
  }

  function badge(c, nx, ny, n, state, T, final, flipT) {
    var bw = final ? 17 : 15, bh = final ? 11 : 9, bx = nx - Math.floor(bw / 2), by = ny - (final ? 17 : 14);
    var fill = T(state === 'done' ? 'done' : state === 'current' ? 'current' : state === 'available' ? 'available' : 'locked');
    var ink = state === 'locked' ? '#93958f' : (luma(fill) > 0.32 ? C.ink : '#fff8e6');
    var sy = flipT == null ? 1 : Math.abs(Math.cos(flipT * Math.PI));   /* flip during unlock */
    var h = Math.max(1, Math.round(bh * sy)), oy = Math.round((bh - h) / 2);
    rect(c, nx, by + bh, 1, final ? 5 : 4, C.ink);
    rect(c, bx + 1, by + oy, bw - 2, h, C.ink); rect(c, bx, by + oy + 1, bw, Math.max(1, h - 2), C.ink);
    if (final) { /* gold frame + wings */
      rect(c, bx + 1, by + oy + 1, bw - 2, Math.max(1, h - 2), '#e2b45a');
      rect(c, bx + 2, by + oy + 2, bw - 4, Math.max(1, h - 4), fill);
      [[-3, 3], [-2, 4], [-2, 2]].forEach(function (p) { px(c, bx + p[0] + 1, by + p[1] + 1, '#e2b45a'); px(c, bx + bw - p[0] - 2, by + p[1] + 1, '#e2b45a'); });
      px(c, bx - 2, by + 5, C.ink); px(c, bx + bw + 1, by + 5, C.ink);
      /* small crest */
      px(c, nx, by - 2, '#e2b45a'); px(c, nx - 1, by - 1, '#e2b45a'); px(c, nx + 1, by - 1, '#e2b45a'); px(c, nx, by - 1, C.gold2); px(c, nx, by - 3, C.ink);
    } else {
      rect(c, bx + 1, by + oy + 1, bw - 2, Math.max(1, h - 2), fill);
    }
    if (h >= bh - 1) {
      c.globalAlpha = 0.35; rect(c, bx + 2, by + 1 + (final ? 1 : 0), bw - 4, 1, '#ffffff');
      c.globalAlpha = 0.25; rect(c, bx + 2, by + bh - 2 - (final ? 1 : 0), bw - 4, 1, '#000000');
      c.globalAlpha = 0.35; rect(c, bx + 2, by + bh, bw - 2, 1, '#000000'); c.globalAlpha = 1;
      digits(c, n, nx - 3, by + (final ? 3 : 2), ink);
    }
  }
  function flag(c, x, y, col, rise) {
    rise = rise == null ? 1 : rise;
    var pole = Math.round(9 * clamp(rise * 1.6, 0, 1));
    for (var j = 0; j < pole; j++) px(c, x, y + 9 - j, C.ink);
    var u = clamp((rise - 0.5) * 2, 0, 1); if (u <= 0) return;
    var rows = ['ccccc', 'cccc.', 'ccc..', 'cc...'], top = y + 9 - pole;
    for (var r = 0; r < 4; r++) for (var q = 0; q < Math.ceil(5 * u); q++) if (rows[r][q] === 'c') px(c, x + 1 + q, top + r, col);
  }
  function padlock(c, x, y, dy) {
    var rows = ['.ooo.', 'o...o', 'ooooo', 'occco', 'ocgco', 'ooooo'];
    for (var r = 0; r < 6; r++) for (var q = 0; q < 5; q++) {
      var ch = rows[r][q];
      if (ch === 'o') px(c, x + q, y + r + (r < 2 ? dy : 0), C.ink);
      else if (ch === 'c') px(c, x + q, y + r, '#93958f');
      else if (ch === 'g') px(c, x + q, y + r, '#e2b45a');
    }
  }
  function ring(c, nx, ny, rx, ry, col, dash, phase) {
    for (var a = 0; a < 72; a++) {
      if (dash && ((a + (phase || 0)) % 6) > 2) continue;
      var t = a / 72 * Math.PI * 2;
      px(c, nx + Math.cos(t) * rx, ny + Math.sin(t) * ry, col);
    }
  }
  function brackets(c, nx, ny, off, col, final) {
    var e = final ? 2 : 0, x0 = nx - 12 - off - e, x1 = nx + 12 + off + e, y0 = ny - 19 - off - e * 2, y1 = ny + 7 + off, L = 3;
    [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(function (k) {
      for (var i = 0; i < L; i++) { px(c, k[0] + i * k[2], k[1], col); px(c, k[0], k[1] + i * k[3], col); }
    });
  }

  /* ---------------------------------------------------------- static scene (built once per layout) */
  function buildScene(fond, atlas, layout) {
    var S = document.createElement('canvas'); S.width = W; S.height = H;
    var s = S.getContext('2d'); s.imageSmoothingEnabled = false;
    function off() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
    var bodyC = off(), topC = off(), shC = off();
    var b = bodyC.getContext('2d'), t = topC.getContext('2d'), sh = shC.getContext('2d');
    function blit(ctx, name, x, y) {
      var r = ATLAS.sprites[name]; if (!r) return;
      ctx.drawImage(atlas, r[0], r[1], r[2], r[3], Math.round(x - r[4]), Math.round(y - r[5]), r[2], r[3]);
    }
    s.drawImage(fond, 0, 0);
    var isl = layout.islands.slice();
    isl.forEach(function (i) { blit(s, 'isle-' + i.type + '-shallows', i.x, i.y); blit(sh, 'isle-' + i.type + '-shallows', i.x, i.y); });
    isl.sort(function (a, c) { return (a.y + a.h) - (c.y + c.h); });
    isl.forEach(function (i) { blit(s, 'isle-' + i.type, i.x, i.y); blit(b, 'isle-' + i.type, i.x, i.y); blit(t, 'isle-' + i.type + '-top', i.x, i.y); });
    var bodyA = b.getImageData(0, 0, W, H).data, topA = t.getImageData(0, 0, W, H).data, shA = sh.getImageData(0, 0, W, H).data;
    var land = new Uint8Array(W * H); /* 0 water, 1 cliff, 2 plateau */
    var shallow = new Uint8Array(W * H);
    for (var p = 0; p < W * H; p++) { land[p] = topA[p * 4 + 3] > 0 ? 2 : (bodyA[p * 4 + 3] > 0 ? 1 : 0); shallow[p] = shA[p * 4 + 3] > 0 ? 1 : 0; }

    /* path: one catmull spline through start + levels */
    var path = catmull([layout.start].concat(layout.nodes), PER);
    var dist = new Float32Array(W * H).fill(99);
    path.reduce(function (out, q, i) { /* long bridges: fill the gaps between samples, or the deck breaks into beads */
      var o = path[i - 1], m = o ? Math.ceil(Math.hypot(q.x - o.x, q.y - o.y) / 4.5) : 1;
      for (var j = 1; j < m; j++) out.push({ x: o.x + (q.x - o.x) * j / m, y: o.y + (q.y - o.y) * j / m });
      out.push(q); return out;
    }, []).forEach(function (q) {
      for (var y = Math.floor(q.y) - 5; y <= q.y + 5; y++) for (var x = Math.floor(q.x) - 5; x <= q.x + 5; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        var d = Math.hypot(x - q.x, y - q.y), k = y * W + x;
        if (d < dist[k]) dist[k] = d;
      }
    });
    var img = s.getImageData(0, 0, W, H), D = img.data, PW = 2.4;
    function set(k, col, f) { var v = hex(col); D[k * 4] = v[0] * (f || 1); D[k * 4 + 1] = v[1] * (f || 1); D[k * 4 + 2] = v[2] * (f || 1); }
    function mul(k, f) { D[k * 4] *= f; D[k * 4 + 1] *= f; D[k * 4 + 2] *= f; }
    var bridge = new Uint8Array(W * H);
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var k = y * W + x, d = dist[k];
      if (d >= 3.6) continue;
      var L = land[k];
      if (d < PW) {
        if (L === 2) {
          var tile = ((Math.floor(x / 3) + Math.floor(y / 2)) % 2) === 0;
          set(k, tile ? C.stone[4] : C.stone[3]);
          if (hash(k) > 0.9) set(k, C.stone[2]);
        } else if (L === 1) {
          set(k, y % 3 === 0 ? C.stone[1] : (y % 3 === 1 ? C.stone[4] : C.stone[3]));
        } else if (y > HORIZON) {
          var m3 = (x + y) % 3; set(k, C.plank[m3 === 0 ? 0 : m3 === 1 ? 2 : 1]); bridge[k] = 1;
        }
      } else if (d < 3.5) {
        if (L === 2) mul(k, 0.62);
        else if (L === 0 && y > HORIZON) { set(k, C.rope); bridge[k] = 1; }
      }
    }
    for (y = H - 1; y >= 0; y--) for (x = W - 1; x >= 0; x--) {
      k = y * W + x;
      if (land[k] || bridge[k] || y < HORIZON + 2) continue;
      var sx = x - 2, sy = y - 3;
      if (sx >= 0 && sy >= 0 && bridge[sy * W + sx]) mul(k, 0.66);
    }
    s.putImageData(img, 0, 0);
    /* rope posts on bridges */
    for (var i = 0; i < path.length - 1; i += 9) {
      var q = path[i], qk = Math.round(q.y) * W + Math.round(q.x);
      if (q.x < 0 || q.y < HORIZON || land[qk]) continue;
      var dx = path[i + 1].x - q.x, dy = path[i + 1].y - q.y, l = Math.hypot(dx, dy) || 1;
      [-1, 1].forEach(function (sg) {
        var ox = q.x - dy / l * 3.6 * sg, oy = q.y + dx / l * 3.6 * sg;
        px(s, ox, oy, '#3a2416'); px(s, ox, oy - 1, C.plank[2]);
      });
    }
    /* level seals */
    layout.nodes.forEach(function (n, k2) { seal(s, n[0], n[1], k2 === layout.nodes.length - 1); });

    /* props: landmarks + trees, depth-sorted, kept clear of the path and of the levels */
    var items = [], foot = [];
    layout.landmarks.forEach(function (l) {
      var r = ATLAS.sprites[l[0]]; if (!r) return;
      items.push({ n: l[0], x: l[1], y: l[2] });
      foot.push([l[1] - r[4] - 2, l[2] - r[5], l[1] - r[4] + r[2] + 2, l[2] + 2]);
    });
    function nearLevel(x, y) { for (var j = 0; j < layout.nodes.length; j++) if (Math.hypot(x - layout.nodes[j][0], y - layout.nodes[j][1]) < 15) return true; return false; }
    function inFoot(x, y) { for (var j = 0; j < foot.length; j++) { var f = foot[j]; if (x > f[0] && x < f[2] && y > f[1] && y < f[3]) return true; } return false; }
    var leaves = [];
    layout.islands.forEach(function (il) {
      var meta = ATLAS.islands.filter(function (m) { return m.type === il.type; })[0]; if (!meta) return;
      meta.trees.forEach(function (tr, j) {
        if (j % 2) return;
        var x = il.x + tr[0], y = il.y + tr[1];
        if (x < 0 || x >= W || y < 0 || y >= H) return;
        if (dist[y * W + x] < 6.5 || nearLevel(x, y) || inFoot(x, y)) return;
        var v = TREE_VARIANTS[tr[2]];
        items.push({ n: v, x: x, y: y });
        if (v.charAt(0) === 't') { var rr = +v.charAt(6) || 4; leaves.push([x - 1 - Math.round(rr * 0.4), y - rr - 2 - Math.round(rr * 0.5), hash(x * 3 + y)]); }
        else leaves.push([x, y - (v === 'cyp-11' ? 10 : 8), hash(x + y * 7)]);
      });
    });
    items.sort(function (a, c) { return a.y - c.y; });
    items.forEach(function (it) { blit(s, it.n, it.x, it.y); });

    /* lantern posts along paved stretches */
    var lanterns = [];
    for (i = 18; i < path.length - 1; i += 24) {
      q = path[i];
      var dxx = path[i + 1].x - q.x, dyy = path[i + 1].y - q.y, ll = Math.hypot(dxx, dyy) || 1;
      var lx = Math.round(q.x - dyy / ll * 5), ly = Math.round(q.y + dxx / ll * 5);
      if (lx < 0 || ly < 0 || lx >= W || ly >= H || land[ly * W + lx] !== 2 || nearLevel(lx, ly)) continue;
      px(s, lx, ly, C.stone[1]); px(s, lx, ly - 1, C.stone[3]); px(s, lx + 1, ly, '#0a0e10');
      lanterns.push([lx, ly - 2, hash(lx * 11 + ly)]);
    }

    /* grading: warm light from the sun, soft dithered vignette */
    img = s.getImageData(0, 0, W, H); D = img.data;
    var BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      k = (y * W + x) * 4;
      var dd = Math.hypot((x - 100) / W, (y - 26) / H), warm = clamp(0.5 - dd, 0, 1) * 0.3;
      D[k] = D[k] * (1 - warm) + 255 * warm; D[k + 1] = D[k + 1] * (1 - warm) + 213 * warm; D[k + 2] = D[k + 2] * (1 - warm) + 154 * warm;
      var vg = clamp(Math.hypot((x - W / 2) / W, (y - H / 2) / H) - 0.42, 0, 1);
      if (vg * 3 + (BAY[(y % 4) * 4 + x % 4] / 16 - 0.5) * 0.12 > 0.12) { D[k] *= 0.86; D[k + 1] *= 0.86; D[k + 2] *= 0.86; }
    }
    s.putImageData(img, 0, 0);

    /* animation inputs */
    var glints = [], foam = [];
    for (var g = 0; g < 900 && glints.length < 170; g++) {
      x = Math.floor(hash(g * 3.1) * W); y = HORIZON + 3 + Math.floor(hash(g * 7.7) * (H - HORIZON - 4));
      k = y * W + x;
      if (land[k] || bridge[k] || dist[k] < 4) continue;
      glints.push([x, y, hash(g * 1.3), 0.25 + hash(g * 5.9) * 0.5, Math.abs(x - 100) < 22 + (y - HORIZON) * 0.25]);
    }
    for (y = HORIZON + 5; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
      k = y * W + x;
      if (!shallow[k] || land[k] || bridge[k]) continue;
      if (!shallow[k - 1] || !shallow[k + 1] || !shallow[k - W] || !shallow[k + W]) foam.push([x, y, hash(k)]);
    }
    var falls = [];
    layout.islands.forEach(function (il) {
      var meta = ATLAS.islands.filter(function (m) { return m.type === il.type; })[0];
      (meta && meta.falls || []).forEach(function (f) { falls.push([il.x + f[0], il.y + f[1], f[2]]); });
    });
    var beacon = null;
    layout.landmarks.forEach(function (l) {
      if (l[0] === 'sanctum' && ATLAS.landmarkMeta.sanctum) {
        var r = ATLAS.sprites.sanctum, bm = ATLAS.landmarkMeta.sanctum.beacon;
        beacon = [l[1] - r[4] + bm[0], l[2] - r[5] + bm[1]];
      }
    });
    return { canvas: S, path: path, land: land, glints: glints, foam: foam, falls: falls, leaves: leaves, lanterns: lanterns, beacon: beacon };
  }

  /* ---------------------------------------------------------- environment animation (per frame) */
  function drawEnvironment(c, sc, t, finalOpen) {
    var i, g;
    /* sea glints, drifting with the swell; warm ones in the sun's path */
    for (i = 0; i < sc.glints.length; i++) {
      g = sc.glints[i];
      var ph = (t * g[3] + g[2]) % 1;
      if (ph > 0.28) continue;
      var x = g[0] + Math.round(Math.sin(t * 0.4 + g[2] * 6) * 1.5), len = ph < 0.08 || ph > 0.2 ? 1 : 2 + (g[1] > 150 ? 1 : 0);
      c.fillStyle = g[4] ? C.glintWarm : C.glint; c.globalAlpha = g[4] ? 0.95 : 0.6;
      c.fillRect(x, g[1], len, 1);
    }
    c.globalAlpha = 1;
    /* shoreline foam breathing */
    c.fillStyle = C.foam; c.globalAlpha = 0.55;
    for (i = 0; i < sc.foam.length; i++) {
      g = sc.foam[i];
      if (Math.sin(t * 1.1 + g[2] * 9 + g[0] * 0.05) > 0.86) c.fillRect(g[0], g[1], 1, 1);
    }
    c.globalAlpha = 1;
    /* waterfalls */
    sc.falls.forEach(function (f) {
      for (var y = 0; y < f[2]; y++) for (var q = 0; q < 3; q++) {
        var v = (y * 1 + q * 2 - Math.floor(t * 22)) & 3;
        px(c, f[0] + q, f[1] + y, v < 2 ? '#e8f4ea' : (q === 0 ? '#bfe0d6' : '#7fbab0'));
      }
      for (var k = 0; k < 9; k++) {
        var a = hash(k * 3 + Math.floor(t * 8)), bx = f[0] + 1 + Math.round((a - 0.5) * 9), by = f[1] + f[2] - Math.round(hash(k + Math.floor(t * 8)) * 3);
        c.globalAlpha = 0.75; px(c, bx, by, '#f4fbf2'); c.globalAlpha = 1;
      }
    });
    /* wind through the canopy: a slow gust crossing the map */
    var gust = (t * 34) % 760 - 140;
    c.fillStyle = C.leaf;
    for (i = 0; i < sc.leaves.length; i++) {
      g = sc.leaves[i];
      var near = Math.abs(g[0] - gust + g[1] * 0.3) < 14;
      if (near || Math.sin(t * 0.8 + g[2] * 40) > 0.985) c.fillRect(g[0], g[1], 1, 1);
    }
    /* lanterns */
    sc.lanterns.forEach(function (l) {
      var f = 0.6 + 0.4 * Math.sin(t * 7 + l[2] * 20) * Math.sin(t * 2.3 + l[2] * 9);
      px(c, l[0], l[1], f > 0.75 ? C.gold2 : f > 0.4 ? C.gold : C.amber);
      c.globalAlpha = 0.18 * f; c.fillStyle = C.gold; c.fillRect(l[0] - 1, l[1] - 1, 3, 3); c.globalAlpha = 1;
    });
    /* gulls */
    for (i = 0; i < 3; i++) {
      var bx = ((t * (5 + i) + i * 170) % 560) - 40, by = 16 + i * 6 + Math.round(Math.sin(t * 0.7 + i) * 2), up = Math.floor(t * 3 + i) % 2;
      px(c, bx, by, '#5a3e3a'); px(c, bx - 1, by - up, '#5a3e3a'); px(c, bx + 1, by - up, '#5a3e3a'); px(c, bx - 2, by - up, '#5a3e3a'); px(c, bx + 2, by - up, '#5a3e3a');
    }
    /* the final sanctum's beacon */
    if (sc.beacon) {
      var bxx = sc.beacon[0], byy = sc.beacon[1];
      var pulse = finalOpen ? 0.22 + 0.1 * Math.sin(t * 1.6) : 0.07 + 0.03 * Math.sin(t * 0.9);
      for (var y = byy; y >= 0; y--) {
        var fade = (y / byy);
        c.globalAlpha = pulse * (0.35 + 0.65 * fade); c.fillStyle = C.gold;
        c.fillRect(bxx - 1, y, 3, 1);
        c.globalAlpha = pulse * 0.5 * fade; c.fillRect(bxx - 3, y, 1, 1); c.fillRect(bxx + 3, y, 1, 1);
      }
      c.globalAlpha = 1;
      for (i = 0; i < 6; i++) {
        var a = t * (finalOpen ? 0.9 : 0.3) + i * Math.PI / 3, rr = 9 + Math.sin(t + i) * 1.5;
        c.globalAlpha = finalOpen ? 0.9 : 0.35;
        px(c, bxx + Math.cos(a) * rr, byy + 4 + Math.sin(a) * rr * 0.45, i % 2 ? C.gold2 : C.gold);
      }
      c.globalAlpha = 1;
    }
  }

  /* ---------------------------------------------------------- DOM */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function mount(root, opts) {
    opts = opts || {};
    function copy(list) { return list.map(function (l) { return Object.assign({}, l); }); }
    var levels = copy(opts.levels), initial = copy(levels);
    var layout = layoutFor(levels.length), N = levels.length, FINAL = N - 1;
    var mobile, compact, SC;

    var wrap = el('div', 'ar-home');
    wrap.setAttribute('data-theme', 'archipel'); wrap.setAttribute('data-concept', 'c');
    root.appendChild(wrap);
    var scroller = el('div', 'ar-scroller'); scroller.tabIndex = -1; wrap.appendChild(scroller);
    var stage = el('div', 'ar-stage'); scroller.appendChild(stage);
    var cv = el('canvas', 'ar-map'); cv.width = W; cv.height = H;
    cv.setAttribute('aria-hidden', 'true');
    stage.appendChild(cv);
    var ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;

    var course = opts.course;
    var cart = el('header', 'ar-cartouche'); wrap.appendChild(cart);
    var panel = el('section', 'ar-panel'); panel.setAttribute('aria-live', 'polite'); wrap.appendChild(panel);
    var legend = el('footer', 'ar-legend',
      '<span><i class="ar-key ar-key--done"></i>Terminé</span><span><i class="ar-key ar-key--current"></i>En cours</span>' +
      '<span><i class="ar-key ar-key--available"></i>Disponible</span><span><i class="ar-key ar-key--locked"></i>Verrouillé</span>' +
      '<span class="ar-hint"><kbd>\u2190</kbd><kbd>\u2192</kbd> parcourir <kbd>Entrée</kbd> ouvrir</span>');
    wrap.appendChild(legend);
    /* list of levels for keyboard and screen readers (visually hidden, focusable) */
    var nav = el('nav', 'ar-sr'); nav.setAttribute('aria-label', 'Niveaux du cours');
    var navList = el('ol'); nav.appendChild(navList); wrap.appendChild(nav);
    var enter = el('div', 'ar-enter'); enter.hidden = true; wrap.appendChild(enter);

    var selected = 0, hover = -1, T = function (n) { return getComputedStyle(wrap).getPropertyValue('--' + n).trim() || FALLBACK[n]; };
    var scene = null, fx = [], marker = null, trailAnim = null, busy = false, still = reduced();
    function curIdx() { for (var i = 0; i < N; i++) if (levels[i].state === 'current') return i; return -1; }
    function home() { var c = curIdx(); return c >= 0 ? c : levels[FINAL].state === 'done' ? FINAL : 0; }
    selected = home();
    var tools = opts.tools, leaving = 0; /* tools: optional element with the progression buttons */
    function placeTools() {
      if (!tools) return;
      var place = getComputedStyle(legend).display === 'none' ? cart : legend, focus = document.activeElement;
      if (tools.parentNode !== place) { var had = tools.contains(focus); place.appendChild(tools); if (had) focus.focus({ preventScroll: true }); }
    }

    /* ---- screen: the map always covers the window. The scale is whole in screen pixels, not CSS pixels: with a 125 %
       display, 3.2 is sharp and fills a 1536 px window. What exceeds the window scrolls under the panels. */
    function fit() {
      var vw = root.clientWidth, vh = opts.height || window.innerHeight, low = vh < 560;
      mobile = vw < 760 && !low; compact = mobile || vh < 700 || vw < 900;
      var dpr = window.devicePixelRatio || 1, least = mobile || (low && vw <= W * 2) ? 2 : 3;
      var cover = Math.max(least, vw / W, (mobile ? vh - 340 : vh) / H); /* 340: title bar and bottom sheet on a phone */
      SC = Math.ceil(cover * dpr - 0.003) / dpr; /* 0.003: the browser rounds window sizes */
      wrap.classList.toggle('ar-mobile', mobile); wrap.classList.toggle('ar-compact', compact); wrap.classList.toggle('ar-low', low);
      wrap.style.height = vh + 'px';
      stage.style.width = cv.style.width = W * SC + 'px'; stage.style.height = cv.style.height = H * SC + 'px';
    }

    /* ---- cartouche */
    function renderCart() {
      var focus = tools && tools.contains(document.activeElement) ? document.activeElement : null;
      var done = levels.filter(function (l) { return l.state === 'done'; }).length, ci = curIdx(), cur = levels[ci];
      var pct = Math.round((done + (cur && cur.of ? cur.progress / cur.of : 0)) / N * 100);
      cart.innerHTML = '<p class="ar-kicker">' + course.subject + '</p><h1 class="ar-title' + (course.title.length > 24 ? ' ar-title--long' : '') + '">' + course.title + '</h1>' +
        '<div class="ar-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Progression du cours">' +
        '<div class="ar-segs" style="--n:' + N + '">' + levels.map(function (l, i) {
          return '<i class="ar-seg ar-seg--' + l.state + (i === FINAL ? ' ar-seg--final' : '') + '"' + (l.state === 'current' && l.of ? ' style="--fill:' + (l.progress / l.of * 100) + '%"' : '') + '></i>';
        }).join('') + '</div>' +
        '<p class="ar-progress-text"><span><b>' + done + '</b> sur ' + N + ' niveaux terminés</span><span>' + pct + '\u00a0%</span></p></div>';
      placeTools(); if (focus) focus.focus({ preventScroll: true });
    }
    /* ---- level list */
    function renderNav() {
      navList.innerHTML = levels.map(function (l, i) {
        return '<li><button type="button" data-i="' + i + '"' + (i === selected ? ' aria-current="true"' : '') + '>Niveau ' + l.n + ', ' + l.title + ', ' + STATE_LABEL[l.state].toLowerCase() + '</button></li>';
      }).join('');
      Array.prototype.forEach.call(navList.querySelectorAll('button'), function (b) {
        b.addEventListener('focus', function () { select(+b.getAttribute('data-i')); });
        b.addEventListener('click', function () { select(+b.getAttribute('data-i')); openChapter(); });
      });
    }
    /* ---- preview panel */
    function renderPanel() {
      var hadFocus = panel.contains(document.activeElement), l = levels[selected], s = l.state, isFinal = selected === FINAL, action, sub = '';
      if (s === 'done') { action = 'Revoir le niveau'; sub = l.score ? 'Score ' + l.score : 'Validé'; }
      else if (s === 'current') { action = isFinal ? 'Relever le défi' : l.of ? 'Reprendre' : 'Commencer'; sub = l.of ? 'Section ' + l.progress + ' sur ' + l.of : 'Prêt à démarrer'; }
      else if (s === 'available') { action = isFinal ? 'Relever le défi' : 'Commencer'; sub = 'Prêt à démarrer'; }
      else { action = 'Verrouillé'; sub = 'Après le niveau ' + levels[selected - 1].n; }
      panel.setAttribute('data-state', s); panel.classList.toggle('ar-panel--final', isFinal);
      panel.innerHTML =
        (isFinal ? '<p class="ar-final-tag"><span>Épreuve finale</span></p>' : '') +
        '<p class="ar-kicker"><span class="ar-lvl">Niveau ' + l.n + '</span><span aria-hidden="true">\u00b7</span>' + l.kind + '<span class="ar-dur">' + l.min + '\u00a0min</span></p>' +
        '<h2 class="ar-chapter">' + l.title + '</h2>' +
        '<p class="ar-status"><i class="ar-key ar-key--' + s + '"></i><b>' + STATE_LABEL[s] + '</b><span>' + sub + '</span></p>' +
        (s === 'current' && l.of ? '<div class="ar-mini" aria-hidden="true"><i style="width:' + (l.progress / l.of * 100) + '%"></i></div>' : '') +
        '<div class="ar-more"><p class="ar-text">' + l.text + '</p>' +
        '<ul class="ar-points">' + l.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ar-actions"><button class="ar-btn" type="button"' + (s === 'locked' ? ' disabled' : '') + '>' + action + (s === 'locked' ? '' : '<span aria-hidden="true">\u2192</span>') + '</button>' +
        (compact ? '<button class="ar-toggle" type="button" aria-expanded="false">Détails</button>' : '') + '</div>';
      panel.querySelector('.ar-btn').addEventListener('click', openChapter);
      var tg = panel.querySelector('.ar-toggle');
      if (tg) tg.addEventListener('click', function () { var o = panel.classList.toggle('is-open'); tg.setAttribute('aria-expanded', o); tg.textContent = o ? 'Réduire' : 'Détails'; reveal(selected, true); });
      panel.classList.remove('is-long'); panel.classList.toggle('is-long', panel.scrollHeight > panel.clientHeight);
      if (hadFocus) (s === 'locked' ? wrap : panel.querySelector('.ar-btn')).focus({ preventScroll: true });
    }
    function select(i) {
      if (i === selected || i < 0 || i >= N) return;
      selected = i; renderPanel();
      Array.prototype.forEach.call(navList.querySelectorAll('button'), function (b, j) { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      reveal(i, true); if (still) draw(0);
    }
    /* scroll so that level i sits clear of the panels, as close to the centre as possible */
    function reveal(i, smooth) {
      stage.style.marginBottom = mobile ? panel.offsetHeight + 'px' : 0; /* the bottom sheet must not hide the lowest levels */
      var box = scroller.getBoundingClientRect(), n = layout.nodes[i], x = n[0] * SC, y = n[1] * SC;
      var top = y - (i === curIdx() ? 42 : 20) * SC, side = 13 * SC, low = y + 8 * SC;
      var maxX = Math.max(0, scroller.scrollWidth - scroller.clientWidth), maxY = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      var walls = [cart, panel, legend].map(function (e) {
        var r = e.getBoundingClientRect(); return { x0: r.left - box.left, x1: r.right - box.left, y0: r.top - box.top, y1: r.bottom - box.top };
      });
      function hidden(sx, sy) {
        var over = Math.max(0, sy - top) + Math.max(0, low - sy - scroller.clientHeight) + Math.max(0, sx - x + side) + Math.max(0, x + side - sx - scroller.clientWidth);
        walls.forEach(function (w) {
          var ox = Math.min(x + side - sx, w.x1) - Math.max(x - side - sx, w.x0), oy = Math.min(low - sy, w.y1) - Math.max(top - sy, w.y0);
          if (ox > 0 && oy > 0) over += Math.min(ox, oy);
        });
        return over;
      }
      var cx = clamp(x - scroller.clientWidth / 2, 0, maxX), cy = clamp((top + low - scroller.clientHeight) / 2, 0, maxY), best = null;
      function test(sx, sy) {
        var cost = hidden(sx, sy) * 1e4 + Math.hypot(sx - cx, sy - cy);
        if (!best || cost < best[0]) best = [cost, sx, sy];
      }
      test(cx, cy);
      for (var sx = 0; sx < maxX + 12; sx += 12) for (var sy = 0; sy < maxY + 12; sy += 12) test(Math.min(sx, maxX), Math.min(sy, maxY));
      scroller.scrollTo({ left: best[1], top: best[2], behavior: smooth && !still ? 'smooth' : 'auto' });
    }

    /* ---- chapter entry: zoom into the level, fade to the chapter's title card */
    function openChapter() {
      var l = levels[selected];
      if (l.state === 'locked' || busy) return;
      busy = true;
      var n = layout.nodes[selected];
      stage.style.transformOrigin = (n[0] * SC) + 'px ' + (n[1] * SC) + 'px';
      wrap.classList.add('is-entering');
      enter.innerHTML = '<div class="ar-enter-card"><p class="ar-kicker">Niveau ' + l.n + ' \u00b7 ' + l.kind + '</p>' +
        '<h2 class="ar-enter-title">' + l.title + '</h2><div class="ar-loader" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<p class="ar-enter-note">' + (opts.open ? 'Ouverture du chapitre\u2026' : 'La page du chapitre s\u2019ouvrira ici.') + '</p>' +
        '<button type="button" class="ar-back">\u2190 Retour à la carte</button></div>';
      enter.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add('is-in'); }); });
      enter.querySelector('.ar-back').addEventListener('click', closeChapter);
      if (opts.open) leaving = setTimeout(function () { opts.open(l); }, still ? 200 : 1600);
      setTimeout(function () { var b = enter.querySelector('.ar-back'); if (b) b.focus({ preventScroll: true }); }, still ? 50 : 1100);
    }
    function closeChapter() {
      clearTimeout(leaving);
      wrap.classList.remove('is-in');
      setTimeout(function () {
        wrap.classList.remove('is-entering'); enter.hidden = true; busy = false;
        var b = panel.querySelector('.ar-btn'); if (b) b.focus({ preventScroll: true });
      }, still ? 50 : 700);
    }

    /* ---- progression sequence (complete current → marker travels → next level unlocks) */
    function completeCurrent() { /* demo strip only: real sites pass their own states to advance() */
      var k = curIdx(); if (k < 0 || k >= FINAL) return;
      var next = copy(levels);
      next[k].state = 'done'; next[k].score = next[k].score || '9/10';
      next[k + 1].state = 'current'; next[k + 1].progress = 0; next[k + 1].of = next[k + 1].of || 4;
      if (k + 2 < N && next[k + 2].state === 'locked') next[k + 2].state = 'available';
      advance(next);
    }
    /* animate from the states on screen to the target states; false if the map is not ready or already moving */
    function advance(target) {
      if (busy || !scene) return false;
      var from = curIdx(), to = -1, now = performance.now();
      target.forEach(function (l, i) { if (l.state === 'current') to = i; });
      var goal = to < 0 || (target[FINAL].state === 'done' && levels[FINAL].state !== 'done') ? FINAL : to;
      if (still) { set(target, goal); return true; } /* reduced motion: resolve at once, no travel and no effects */
      busy = true;
      levels.forEach(function (l, k) {
        if (k === FINAL || l.state === 'done' || target[k].state !== 'done') return;
        levels[k] = Object.assign({}, target[k]); fx.push({ type: 'flag', k: k, t0: now });
      });
      function finish() {
        marker = null; trailAnim = null;
        levels = target.map(function (l, i) {
          var held = levels[i].state, flips = l.state !== held && (held === 'locked' || (i === FINAL && l.state === 'done'));
          if (flips) fx.push({ type: 'unlock', k: i, t0: performance.now() + 200, dur: 1300, onFlip: function () { levels[i].state = l.state; } });
          return Object.assign({}, l, flips ? { state: held } : null);
        });
        selected = goal; renderAll(); busy = false;
      }
      reveal(goal, true);
      if (from < 0 || to < 0 || from === to) { finish(); return true; }
      var wasLocked = levels[to].state === 'locked';
      if (wasLocked) fx.push({ type: 'unlock', k: to, t0: now + 300, dur: 1300, onFlip: function () { levels[to].state = 'available'; } });
      trailAnim = { seg: to, t0: now + (wasLocked ? 900 : 200), dur: 900 };
      var a = (from + 1) * PER, b = (to + 1) * PER, len = 0;
      for (var i = a; i < b; i++) len += Math.hypot(scene.path[i + 1].x - scene.path[i].x, scene.path[i + 1].y - scene.path[i].y);
      marker = { a: a, b: b, t0: now + (wasLocked ? 1500 : 700), dur: clamp(len * 18, 1100, 2600), done: finish };
      renderAll();
      return true;
    }
    /* show these states at once */
    function set(next, sel) {
      levels = copy(next); fx = []; marker = null; trailAnim = null; busy = false;
      if (sel != null) selected = sel;
      renderAll(); reveal(selected, false); if (still) draw(0);
    }
    function reset() { if (!busy) { levels = copy(initial); set(levels, home()); } }
    function renderAll() { renderCart(); renderNav(); renderPanel(); }

    /* ---- per-frame drawing */
    function draw(now) {
      if (!scene) return;
      var t = still ? 0 : now / 1000;
      ctx.drawImage(scene.canvas, 0, 0);
      drawEnvironment(ctx, scene, t, levels[FINAL].state !== 'locked');
      var ci = home(), P = scene.path, i; /* once everything is done the head stays in the sanctuary */
      /* trail: walked stretches lit, the way to an available level dotted */
      var reach = -1; for (i = 0; i < N; i++) if (levels[i].state === 'done' || levels[i].state === 'current') reach = i;
      for (i = 0; i < P.length; i += 6) {
        var q = P[i], seg = Math.min(q.seg, N - 1), lit = seg <= reach;
        if (trailAnim && seg === trailAnim.seg) { var u = clamp((now - trailAnim.t0) / trailAnim.dur, 0, 1); lit = (i - seg * PER) / PER < u; }
        if (lit) { px(ctx, q.x, q.y, T('done')); px(ctx, q.x + 1, q.y, C.ink); }
        else if (levels[seg].state === 'available' && i % 12 === 0) px(ctx, q.x, q.y, T('available'));
      }
      for (var k = 0; k < N; k++) {
        var n = layout.nodes[k], s = levels[k].state, isF = k === FINAL;
        if (s === 'current' && !marker) { var pu = still ? 0.5 : (Math.sin(t * 3) + 1) / 2; ring(ctx, n[0], n[1], (isF ? 13 : 11) + pu * 2, (isF ? 7 : 6) + pu, T('current')); }
        if (s === 'available') ring(ctx, n[0], n[1], isF ? 13 : 11, isF ? 7 : 6, T('available'), true, still ? 0 : Math.floor(t * 5));
        var un = null, fl = null;
        fx.forEach(function (f) { if (f.k === k) { if (f.type === 'unlock') un = f; if (f.type === 'flag') fl = f; } });
        var flipT = null;
        if (un) { var ut = (now - un.t0) / un.dur; if (ut > 0.35 && ut < 0.65) flipT = (ut - 0.35) / 0.3; }
        badge(ctx, n[0], n[1], levels[k].n, s, T, isF, flipT);
        if (s === 'done') flag(ctx, n[0] + (isF ? 10 : 9), n[1] - 13, T('done'), fl ? clamp((now - fl.t0) / 700, 0, 1) : 1);
        if (s === 'locked') {
          var shake = un && now > un.t0 && (now - un.t0) / un.dur < 0.25 ? (Math.floor(now / 50) % 2 ? 1 : -1) : 0;
          if (!un || (now - un.t0) / un.dur < 0.25) padlock(ctx, n[0] + (isF ? 10 : 9) + shake, n[1] - 8, un && now > un.t0 ? -Math.round(clamp((now - un.t0) / 200, 0, 1)) : 0);
          ctx.globalAlpha = 0.4; ctx.fillStyle = '#0b0a0c'; ctx.beginPath(); ctx.ellipse(n[0], n[1], isF ? 10 : 9, isF ? 5.5 : 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        }
        if (k === hover && k !== selected) brackets(ctx, n[0], n[1], 0, 'rgba(241,230,204,0.55)', isF);
      }
      /* effects */
      fx = fx.filter(function (f) {
        var u = (now - f.t0) / (f.dur || 700), n = layout.nodes[f.k], j;
        if (u < 0) return true;
        if (f.type === 'unlock') {
          if (u >= 0.5 && f.onFlip) { f.onFlip(); f.onFlip = null; renderAll(); }
          if (u > 0.22 && u < 0.8) { /* lock shards */
            var v = (u - 0.22) / 0.58;
            for (j = 0; j < 5; j++) {
              var sx = n[0] + 10 + (j - 2) * (1 + v * 4), sy = n[1] - 7 + v * v * 14 - (j % 2) * v * 3;
              ctx.globalAlpha = 1 - v; px(ctx, sx, sy, j % 2 ? '#93958f' : C.ink);
            }
            ctx.globalAlpha = 1;
          }
          if (u > 0.3) { /* rune ring + light column */
            var w = (u - 0.3) / 0.7;
            ctx.globalAlpha = 1 - w; ring(ctx, n[0], n[1], 9 + w * 14, 5 + w * 7, C.gold);
            ctx.globalAlpha = (1 - w) * 0.55; ctx.fillStyle = C.gold; ctx.fillRect(n[0] - 1, n[1] - 40 * (1 - w * 0.4), 3, 40 * (1 - w * 0.4));
            ctx.globalAlpha = 1 - w;
            for (j = 0; j < 8; j++) { var a = j / 8 * Math.PI * 2 + w; px(ctx, n[0] + Math.cos(a) * (6 + w * 18), n[1] - 6 + Math.sin(a) * (4 + w * 9), j % 2 ? C.gold2 : C.gold); }
            ctx.globalAlpha = 1;
          }
          return u < 1;
        }
        if (f.type === 'flag') return u < 1;
        return false;
      });
      /* selection */
      var sn = layout.nodes[selected];
      brackets(ctx, sn[0], sn[1], still ? 1 : Math.round((Math.sin(t * 4) + 1) / 2), T('on-map'), selected === FINAL);
      /* marker: idle above the current level, or travelling along the path */
      if (marker && now >= marker.t0) {
        var mu = clamp((now - marker.t0) / marker.dur, 0, 1), e = ease(mu), fpos = marker.a + (marker.b - marker.a) * e;
        var i0 = Math.floor(fpos), fr = fpos - i0, p0 = P[i0], p1 = P[Math.min(i0 + 1, P.length - 1)];
        var mx = p0.x + (p1.x - p0.x) * fr, my = p0.y + (p1.y - p0.y) * fr;
        var hops = Math.max(2, Math.round(marker.dur / 380)), hop = Math.abs(Math.sin(e * Math.PI * hops)) * 3;
        var dirx = P[Math.min(i0 + 4, P.length - 1)].x - p0.x;
        ctx.globalAlpha = 0.35; ctx.fillStyle = '#0a0e10'; ctx.beginPath(); ctx.ellipse(mx + 1, my + 1, 4 - hop * 0.5, 1.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        drawHead(ctx, Math.round(mx - 8), Math.round(my - 18 - hop), dirx < 0);
        if (mu >= 1) { var d = marker.done; d(); }
      } else if (ci >= 0) {
        var cn = layout.nodes[ci], bob = still ? 0 : Math.round(Math.sin(t * 2.4) * 1.2), tip = cn[1] - (ci === FINAL ? 21 : 18);
        drawArrow(ctx, cn[0], tip - 4 + bob);
        drawHead(ctx, cn[0] - 8, tip - 21 + bob, false);
      }
    }

    /* ---- input */
    function nodeAt(ev) {
      var r = cv.getBoundingClientRect(), mx = (ev.clientX - r.left) / r.width * W, my = (ev.clientY - r.top) / r.height * H;
      for (var i = 0; i < N; i++) { var dx = mx - layout.nodes[i][0], dy = my - (layout.nodes[i][1] - 6); if (dx * dx + dy * dy < 16 * 16) return i; }
      return -1;
    }
    cv.addEventListener('click', function (ev) { var i = nodeAt(ev); if (i >= 0) { if (i === selected && !mobile) openChapter(); else select(i); } });
    cv.addEventListener('mousemove', function (ev) { var i = nodeAt(ev); if (i !== hover) { hover = i; cv.style.cursor = i >= 0 ? 'pointer' : 'default'; } });
    wrap.tabIndex = 0;
    wrap.setAttribute('aria-label', 'Carte du cours ' + course.title + '. Flèches gauche et droite pour parcourir les niveaux, Entrée pour ouvrir.');
    wrap.addEventListener('keydown', function (ev) {
      if (wrap.classList.contains('is-entering')) { if (ev.key === 'Escape') closeChapter(); return; }
      var tgt = ev.target, inPanel = tgt.tagName === 'BUTTON' && !nav.contains(tgt);
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') select(Math.min(N - 1, selected + 1));
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') select(Math.max(0, selected - 1));
      else if (ev.key === 'Home') select(0);
      else if (ev.key === 'End') select(N - 1);
      else if (ev.key === 'Enter' && !inPanel) openChapter();
      else return;
      ev.preventDefault();
    });

    /* ---- demo strip (outside the product UI) */
    if (opts.demo) {
      var demo = el('div', 'ar-demo', '<span>Démonstration</span><button type="button" data-a="next">Terminer le niveau en cours</button><button type="button" data-a="reset">Réinitialiser</button>');
      root.appendChild(demo);
      demo.querySelector('[data-a=next]').addEventListener('click', completeCurrent);
      demo.querySelector('[data-a=reset]').addEventListener('click', reset);
    }

    /* ---- boot */
    var fond = new Image(), atlas = new Image(), loaded = 0, raf = 0;
    function onload() {
      if (++loaded < 2) return;
      scene = buildScene(fond, atlas, layout);
      reveal(selected, false);
      start();
      if (opts.ready) opts.ready();
    }
    function loop(now) { draw(now); raf = requestAnimationFrame(loop); }
    function start() { cancelAnimationFrame(raf); still = reduced(); if (still) draw(0); else raf = requestAnimationFrame(loop); }
    if (window.matchMedia) { var mq = window.matchMedia('(prefers-reduced-motion: reduce)'); if (mq.addEventListener) mq.addEventListener('change', function () { wrap.classList.toggle('is-still', reduced()); start(); }); }
    wrap.classList.toggle('is-still', still);
    window.addEventListener('resize', function () { if (!busy) { fit(); placeTools(); renderPanel(); reveal(selected, false); } });
    fit();
    fond.onload = atlas.onload = onload;
    fond.src = PM.IMAGES.fond; atlas.src = PM.IMAGES.atlas;
    renderAll();
    return { complete: completeCurrent, reset: reset, advance: advance, set: set, select: select, open: openChapter, close: closeChapter };
  }

  PM.Archipel = { mount: mount, layoutFor: layoutFor, catmull: catmull, ATLAS: ATLAS };
})();
