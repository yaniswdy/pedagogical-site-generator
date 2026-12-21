/* Description de la notion « file » pour le moteur du socle.
   Chaque opération reproduit exactement la fonction de même nom de code/file.c. */
(function () {
  'use strict';
  var CAPACITE = 8;

  /* ---------- Contrôles communs ---------- */
  function fileInit(s, f) {
    var x = s.exister(f).champs;
    if (x.taille === undefined || x.tete === undefined) {
      s.invalide('La file est utilisée avant `initialiser` : en C, `tete` et `taille` ont une valeur indéterminée, et le résultat n’a aucun sens.');
    }
    return x;
  }
  function chaineeInit(s, f) {
    var x = s.exister(f).champs;
    if (x.tete === undefined || x.queue === undefined || x.taille === undefined) {
      s.invalide('La file chaînée est utilisée avant `fc_initialiser` : en C, `tete` et `queue` contiennent des adresses indéterminées.');
    }
    return x;
  }

  /* ---------- Vue de l'état, écrite pour la notion ---------- */
  function echapper(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svg(w, h, label, corps) {
    return '<svg role="img" aria-label="' + echapper(label) + '" viewBox="0 0 ' + w + ' ' + h + '" width="100%">' + corps + '</svg>';
  }
  function boite(x, y, w, h, pleine) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (pleine ? 'var(--_raised)' : 'var(--_sunk)') +
      '" stroke="' + (pleine ? 'var(--_acc)' : 'var(--_rule)') + '" stroke-width="' + (pleine ? 2.5 : 1.5) + '"/>';
  }
  function texte(x, y, t, taille, couleur, ancre) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + taille + '" fill="' + (couleur || 'currentColor') + '" text-anchor="' + (ancre || 'middle') +
      '" font-family="var(--_mono)">' + echapper(t) + '</text>';
  }
  function pointe(x, y) { return '<polygon points="' + (x - 8) + ',' + (y - 5) + ' ' + x + ',' + y + ' ' + (x - 8) + ',' + (y + 5) + '" fill="currentColor"/>'; }
  function pointeBas(x, y) { return '<polygon points="' + (x - 5) + ',' + (y - 8) + ' ' + x + ',' + y + ' ' + (x + 5) + ',' + (y - 8) + '" fill="currentColor"/>'; }

  function vueAbstraite(nom, x) {
    var n = x.taille, valeurs = [];
    for (var i = 0; i < n; i++) valeurs.push(x.donnees[(x.tete + i) % CAPACITE]);
    var corps = '';
    if (n === 0) corps = texte(226, 50, 'file vide', 20, 'var(--_muted)');
    valeurs.forEach(function (v, i) {
      var bx = 10 + i * 54;
      corps += boite(bx, 26, 48, 44, true) + texte(bx + 24, 55, v === undefined ? '?' : v, 20);
      if (i === 0) corps += texte(bx + 24, 18, 'tête', 15, 'var(--_acc)');
      if (i === n - 1) corps += texte(bx + 24, 90, 'queue', 15, 'var(--_acc)');
    });
    return svg(452, 100, nom + ' : ' + (n === 0 ? 'file vide' : 'de la tête à la queue, ' + valeurs.join(', ')), corps);
  }

  function vueTableau(nom, x) {
    var libre = (x.tete + x.taille) % CAPACITE, corps = '';
    for (var i = 0; i < CAPACITE; i++) {
      var occupee = ((i - x.tete + CAPACITE) % CAPACITE) < x.taille, bx = 10 + i * 48, v = x.donnees[i];
      corps += boite(bx, 34, 44, 44, occupee);
      if (v !== undefined) corps += texte(bx + 22, 63, v, 19, occupee ? 'currentColor' : 'var(--_muted)');
      corps += texte(bx + 22, 98, i, 14, 'var(--_muted)');
    }
    corps += texte(10 + x.tete * 48 + 22, 24, 'tête', 15, 'var(--_acc)');
    if (x.taille < CAPACITE) corps += texte(10 + libre * 48 + 22, 124, 'libre', 15, 'var(--_info)');
    var label = nom + ' : tableau de ' + CAPACITE + ' cases, tete = ' + x.tete + ', taille = ' + x.taille +
      (x.taille < CAPACITE ? ', première case libre ' + libre : ', file pleine');
    return svg(404, 134, label, corps);
  }

  function vueChainee(nom, x, tas) {
    function objet(p) { return p && tas.filter(function (o) { return o.id === p.vers; })[0]; }
    var chaine = [], p = x.tete, garde = 0, alerte = [];
    while (p && garde < 16) {
      var o = objet(p);
      if (!o || o.libere || p.libere || p.perdu) { alerte.push('`tete` ou un `suivant` désigne une zone libérée'); break; }
      chaine.push(o); p = o.champs.suivant; garde++;
    }
    var q = objet(x.queue);
    if (x.queue && (!q || q.libere || x.queue.libere)) alerte.push('queue désigne une zone libérée (pointeur pendant)');
    else if (x.queue && chaine.indexOf(q) < 0) alerte.push('queue ne désigne aucun maillon de la chaîne');
    else if (x.queue === null && chaine.length) alerte.push('queue vaut NULL alors que la file n’est pas vide');
    var corps = '', lignes = Math.max(1, Math.ceil(chaine.length / 4)), h = lignes * 100 + 4;
    if (!chaine.length) corps += texte(198, 52, x.queue === null ? 'tete = queue = NULL' : 'tete = NULL', 18, 'var(--_muted)');
    chaine.forEach(function (o, i) {
      var c = i % 4, y0 = Math.floor(i / 4) * 100, bx = 10 + c * 84, ym = y0 + 44;
      if (i < chaine.length - 1) {
        if (c < 3) corps += '<line x1="' + (bx + 56) + '" y1="' + ym + '" x2="' + (bx + 82) + '" y2="' + ym + '" stroke="currentColor" stroke-width="2"/>' + pointe(bx + 83, ym);
        else corps += '<path d="M' + (bx + 56) + ',' + ym + ' H' + (bx + 70) + ' V' + (y0 + 94) + ' H4 V' + (ym + 100) + ' H8" fill="none" stroke="currentColor" stroke-width="2"/>' + pointe(9, ym + 100);
      } else {
        corps += '<line x1="' + (bx + 56) + '" y1="' + ym + '" x2="' + (bx + 74) + '" y2="' + ym + '" stroke="currentColor" stroke-width="2"/>' + pointe(bx + 75, ym) +
          texte(bx + 79, ym + 6, 'NULL', 16, 'var(--_muted)', 'start');
      }
      corps += boite(bx, y0 + 24, 56, 40, true) + texte(bx + 28, y0 + 51, o.champs.valeur === undefined ? '?' : o.champs.valeur, 19);
      if (i === 0) corps += texte(bx + 28, y0 + 16, 'tête', 15, 'var(--_acc)');
      if (o === q) corps += texte(bx + 28, y0 + 84, 'queue', 15, 'var(--_acc)');
    });
    var label = nom + ' : file chaînée, ' + (chaine.length ? 'maillons ' + chaine.map(function (o) { return o.champs.valeur; }).join(' puis ') : 'vide');
    return { svg: svg(396, h, label, corps), alertes: alerte };
  }

  function fuites(e) {
    var atteints = {};
    function suivre(p) {
      var g = 0;
      while (p && p.vers !== undefined && !atteints[p.vers] && g < 64) {
        atteints[p.vers] = true; g++;
        var o = e.tas.filter(function (t) { return t.id === p.vers; })[0];
        p = o && o.champs.suivant;
      }
    }
    e.appels.forEach(function (a) {
      a.variables.forEach(function (v) {
        if (v.champs) { suivre(v.champs.tete); suivre(v.champs.queue); }
        else if (v.valeur && typeof v.valeur === 'object') suivre(v.valeur);
      });
    });
    return e.tas.filter(function (o) { return o.type === 'Maillon' && !o.libere && !atteints[o.id]; });
  }

  function fabriqueVue(mode) {
    return function (hote, P) {
      var zone = P.el('div', null); hote.appendChild(zone);
      return {
        afficher: function (e) {
          zone.innerHTML = '';
          if (!e) { zone.appendChild(P.el('p', null, 'Aucune file pour l’instant.')); return; }
          var vues = 0;
          e.appels.forEach(function (a, ia) {
            a.variables.forEach(function (v) {
              if (!v.champs) return;
              var nom = (ia > 0 ? a.nom + ' : ' : '') + v.nom;
              if (v.type === 'File' && mode !== 'chainee') {
                vues++;
                if (v.champs.taille === undefined || v.champs.tete === undefined) {
                  zone.appendChild(P.el('p', null, '<code>' + echapper(nom) + '</code> : non initialisée (tete et taille indéterminées).'));
                  return;
                }
                zone.appendChild(P.el('p', null, '<code>' + echapper(nom) + '</code> : tete = ' + v.champs.tete + ', taille = ' + v.champs.taille));
                zone.appendChild(P.el('div', null, mode === 'tableau' ? vueTableau(nom, v.champs) : vueAbstraite(nom, v.champs)));
              }
              if (v.type === 'FileChainee' && mode === 'chainee') {
                vues++;
                if (v.champs.tete === undefined || v.champs.queue === undefined) {
                  zone.appendChild(P.el('p', null, '<code>' + echapper(nom) + '</code> : non initialisée (tete et queue indéterminés).'));
                  return;
                }
                var r = vueChainee(nom, v.champs, e.tas);
                zone.appendChild(P.el('p', null, '<code>' + echapper(nom) + '</code> : taille = ' + (v.champs.taille === undefined ? '?' : v.champs.taille)));
                zone.appendChild(P.el('div', null, r.svg));
                r.alertes.forEach(function (t) { zone.appendChild(P.el('p', null, 'Attention : ' + echapper(t) + '.')); });
              }
            });
          });
          if (mode === 'chainee') {
            var perdus = fuites(e);
            if (perdus.length) zone.appendChild(P.el('p', null, 'Maillons alloués devenus inaccessibles (fuite de mémoire) : ' + perdus.map(function (o) { return o.champs.valeur; }).join(', ') + '.'));
          }
          if (!vues) zone.appendChild(P.el('p', null, 'Aucune file déclarée pour l’instant.'));
        }
      };
    };
  }

  window.Notion = {
    entete: 'file.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: { CAPACITE: CAPACITE },
    instructions: ['si', 'boucles', 'fonctions'],
    types: {
      File: { donnees: 'int[' + CAPACITE + ']', tete: 'int', taille: 'int' },
      Maillon: { valeur: 'int', suivant: 'Maillon *' },
      FileChainee: { tete: 'Maillon *', queue: 'Maillon *', taille: 'int' }
    },
    operations: {
      initialiser: { params: ['File *'], role: 'rend la file vide : tete = 0, taille = 0',
        executer: function (s, f) {
          var x = s.exister(f).champs; x.tete = 0; x.taille = 0;
          s.expliquer('La file est vide : `tete` vaut 0 et `taille` vaut 0. Les cases de `donnees` ne sont pas touchées.');
        } },
      est_vide: { params: ['File *'], retour: 'bool', pure: true, role: 'vrai si taille vaut 0',
        executer: function (s, f) {
          var x = fileInit(s, f); s.signaler('lecture');
          s.expliquer('`taille` vaut ' + x.taille + ' : la file ' + (x.taille === 0 ? 'est' : 'n’est pas') + ' vide.');
          return x.taille === 0;
        } },
      est_pleine: { params: ['File *'], retour: 'bool', pure: true, role: 'vrai si taille vaut CAPACITE',
        executer: function (s, f) {
          var x = fileInit(s, f); s.signaler('lecture');
          s.expliquer('`taille` vaut ' + x.taille + ' sur ' + CAPACITE + ' : la file ' + (x.taille === CAPACITE ? 'est' : 'n’est pas') + ' pleine.');
          return x.taille === CAPACITE;
        } },
      enfiler: { params: ['File *', 'int'], retour: 'bool', role: 'ajoute v en queue, sauf si la file est pleine',
        executer: function (s, f, v) {
          var x = fileInit(s, f);
          if (x.taille === CAPACITE) {
            s.signaler('refus');
            s.expliquer('La file est pleine (' + CAPACITE + ' éléments) : `enfiler` renvoie `false` et ne change rien.');
            return false;
          }
          var libre = (x.tete + x.taille) % CAPACITE;
          x.donnees[libre] = v; x.taille++;
          s.expliquer(v + ' est rangé dans la case (' + x.tete + ' + ' + (x.taille - 1) + ') % ' + CAPACITE + ' = ' + libre + ', juste après le dernier. `taille` passe à ' + x.taille + '.');
          return true;
        } },
      defiler: { params: ['File *'], retour: 'bool', role: 'retire l’élément de tête, sauf si la file est vide',
        executer: function (s, f) {
          var x = fileInit(s, f);
          if (x.taille === 0) {
            s.signaler('refus');
            s.expliquer('La file est vide : `defiler` renvoie `false` et ne change rien.');
            return false;
          }
          var ancien = x.tete;
          x.tete = (x.tete + 1) % CAPACITE; x.taille--;
          s.expliquer('L’élément de la case ' + ancien + ' sort. `tete` passe à (' + ancien + ' + 1) % ' + CAPACITE + ' = ' + x.tete + ', `taille` à ' + x.taille + '. La valeur reste dans la case mais ne fait plus partie de la file.');
          return true;
        } },
      premier: { params: ['File *'], retour: 'int', pure: true, role: 'lit l’élément de tête (file non vide)',
        executer: function (s, f) {
          var x = fileInit(s, f);
          if (x.taille === 0) s.invalide('`premier` sur une file vide : la précondition est violée. En C, l’`assert` de `premier` arrête le programme (sans `assert`, on lirait une case qui ne fait pas partie de la file).');
          s.signaler('lecture');
          s.expliquer('La tête est la case ' + x.tete + ' : elle contient ' + x.donnees[x.tete] + '.');
          return x.donnees[x.tete];
        } },
      longueur: { params: ['File *'], retour: 'int', pure: true, role: 'renvoie le nombre d’éléments',
        executer: function (s, f) {
          var x = fileInit(s, f); s.signaler('lecture');
          s.expliquer('La file contient ' + x.taille + ' élément' + (x.taille > 1 ? 's' : '') + '.');
          return x.taille;
        } },

      fc_initialiser: { params: ['FileChainee *'], role: 'rend la file chaînée vide',
        executer: function (s, f) {
          var x = s.exister(f).champs; x.tete = null; x.queue = null; x.taille = 0;
          s.expliquer('`tete` et `queue` valent `NULL`, `taille` vaut 0 : la file est vide.');
        } },
      fc_est_vide: { params: ['FileChainee *'], retour: 'bool', pure: true, role: 'vrai si tete vaut NULL',
        executer: function (s, f) {
          var x = chaineeInit(s, f); s.signaler('lecture');
          s.expliquer('`tete` ' + (x.tete === null ? 'vaut' : 'ne vaut pas') + ' `NULL`.');
          return x.tete === null;
        } },
      fc_enfiler: { params: ['FileChainee *', 'int'], retour: 'bool', role: 'alloue un maillon et l’accroche en queue',
        executer: function (s, f, v) {
          var x = chaineeInit(s, f);
          var m = s.allouer('Maillon');
          m.champs.valeur = v; m.champs.suivant = null;
          if (x.queue === null) {
            x.tete = m;
            s.expliquer('Un maillon contenant ' + v + ' est alloué. La file était vide : `tete` et `queue` le désignent tous les deux.');
          } else {
            s.exister(x.queue, 'f->queue').champs.suivant = m;
            s.expliquer('Un maillon contenant ' + v + ' est alloué et accroché après l’ancien dernier (`f->queue->suivant`). `queue` le désigne maintenant.');
          }
          x.queue = m; x.taille++;
          return true;
        } },
      fc_defiler: { params: ['FileChainee *'], retour: 'bool', role: 'détache et libère le maillon de tête',
        executer: function (s, f) {
          var x = chaineeInit(s, f);
          if (x.tete === null) {
            s.signaler('refus');
            s.expliquer('La file est vide : `fc_defiler` renvoie `false`.');
            return false;
          }
          var ancien = s.exister(x.tete, 'f->tete'), v = ancien.champs.valeur;
          x.tete = ancien.champs.suivant;
          if (x.tete === null) x.queue = null;
          s.liberer(ancien); x.taille--;
          s.expliquer('Le maillon de ' + v + ' est détaché puis libéré par `free`. ' + (x.tete === null ? 'La file devient vide : `queue` est remis à `NULL`.' : '`tete` désigne le maillon suivant.'));
          return true;
        } },
      fc_premier: { params: ['FileChainee *'], retour: 'int', pure: true, role: 'lit la valeur de tête (file non vide)',
        executer: function (s, f) {
          var x = chaineeInit(s, f);
          if (x.tete === null) s.invalide('`fc_premier` sur une file vide : `f->tete` vaut `NULL`. En C, l’`assert` arrête le programme ; sans lui, déréférencer `NULL` est un comportement indéfini.');
          var t = s.exister(x.tete, 'f->tete');
          s.signaler('lecture');
          s.expliquer('Le maillon de tête contient ' + t.champs.valeur + '.');
          return t.champs.valeur;
        } },
      fc_vider: { params: ['FileChainee *'], role: 'libère tous les maillons',
        executer: function (s, f) {
          var x = chaineeInit(s, f), n = 0;
          while (x.tete !== null) {
            var ancien = s.exister(x.tete, 'f->tete');
            x.tete = ancien.champs.suivant;
            if (x.tete === null) x.queue = null;
            s.liberer(ancien); x.taille--; n++;
          }
          s.expliquer(n === 0 ? 'La file est déjà vide : rien à libérer.' : n + ' maillon' + (n > 1 ? 's sont libérés' : ' est libéré') + ' un par un, depuis la tête. La file est vide.');
        } }
    },
    vue: fabriqueVue('abstraite')
  };
  window.NotionVues = { abstraite: fabriqueVue('abstraite'), tableau: fabriqueVue('tableau'), chainee: fabriqueVue('chainee') };
})();
