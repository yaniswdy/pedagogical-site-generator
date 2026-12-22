/* Description de la table de hachage (adressage ouvert, sondage linéaire) pour le moteur du socle.
   Chaque opération reproduit exactement la fonction de même nom de code/hachage.c. */
(function () {
  'use strict';
  var TAILLE = 7, VIDE = 0, OCCUPE = 1, SUPPRIME = 2, ABSENT = -1;

  function reduire(cle, taille) { return ((cle % taille) + taille) % taille; }
  function hacher(cle) { return reduire(cle, TAILLE); }

  function table(s, t) {
    var x = s.exister(t).champs;
    if (x.nb === undefined) {
      s.invalide('La table est utilisée avant `initialiser` : ses champs ont une valeur indéterminée, et les lire est un comportement indéfini en C.');
    }
    return x;
  }

  /* Comme position() dans hachage.c : indice de la clé ou -1, et nombre de cases examinées. */
  function position(x, cle) {
    var depart = hacher(cle);
    for (var i = 0; i < TAILLE; i++) {
      var j = (depart + i) % TAILLE;
      if (x.etats[j] === VIDE) return { p: -1, n: i + 1, depart: depart };
      if (x.etats[j] === OCCUPE && x.cles[j] === cle) return { p: j, n: i + 1, depart: depart };
    }
    return { p: -1, n: TAILLE, depart: depart };
  }

  function chemin(depart, n) {
    var l = [];
    for (var i = 0; i < n; i++) l.push((depart + i) % TAILLE);
    return l.join(', ');
  }

  var Notion = {
    entete: 'hachage.h',
    inclut: ['stdbool.h', 'stdio.h', 'stdlib.h'],
    constantes: { TAILLE: TAILLE, VIDE: VIDE, OCCUPE: OCCUPE, SUPPRIME: SUPPRIME, ABSENT: ABSENT },
    instructions: ['si', 'boucles', 'fonctions'],
    types: {
      Table: { cles: 'int[7]', valeurs: 'int[7]', etats: 'int[7]', nb: 'int' }
    },
    operations: {
      reduire: { params: ['int', 'int'], retour: 'int', pure: true, role: 'ramène une clé entre 0 et taille - 1',
        executer: function (s, cle, taille) {
          if (taille <= 0) s.invalide('`reduire` demande une taille strictement positive : `% ' + taille + '` est une division par zéro ou n’a pas de sens ici.');
          s.signaler('lecture');
          var r = reduire(cle, taille);
          s.expliquer('`' + cle + ' % ' + taille + '` vaut ' + (cle % taille) + (cle % taille < 0 ? ' ; on ajoute ' + taille + ' pour revenir entre 0 et ' + (taille - 1) : '') + ' : indice ' + r + '.');
          return r; } },
      hacher: { params: ['int'], retour: 'int', pure: true, role: 'indice de départ de la clé : reduire(cle, TAILLE)',
        executer: function (s, cle) {
          s.signaler('lecture');
          var r = hacher(cle);
          s.expliquer('`hacher(' + cle + ')` : ' + cle + ' modulo 7 donne la case ' + r + '.');
          return r; } },
      initialiser: { params: ['Table *'], role: 'met toutes les cases à VIDE et nb à 0',
        executer: function (s, t) {
          var x = s.exister(t).champs;
          for (var i = 0; i < TAILLE; i++) { x.cles[i] = 0; x.valeurs[i] = 0; x.etats[i] = VIDE; }
          x.nb = 0;
          s.expliquer('Les 7 cases passent à `VIDE`, `nb` vaut 0.'); } },
      inserer: { params: ['Table *', 'int', 'int'], retour: 'bool', role: 'ajoute le couple ou met à jour la valeur ; false si la table est pleine',
        executer: function (s, t, cle, valeur) {
          var x = table(s, t), depart = hacher(cle), libre = -1, vus = 0;
          for (var i = 0; i < TAILLE; i++) {
            var j = (depart + i) % TAILLE; vus = i + 1;
            if (x.etats[j] === OCCUPE) {
              if (x.cles[j] === cle) {
                x.valeurs[j] = valeur;
                s.expliquer('La clé ' + cle + ' est déjà en case ' + j + ' : sa valeur devient ' + valeur + '. `nb` ne change pas.');
                return true;
              }
            } else {
              if (libre === -1) libre = j;
              if (x.etats[j] === VIDE) break;
            }
          }
          if (libre === -1) {
            s.signaler('refus');
            s.expliquer('Les 7 cases sont `OCCUPE` et ' + cle + ' n’y est pas : la table est pleine, `inserer` renvoie `false`.');
            return false;
          }
          x.cles[libre] = cle; x.valeurs[libre] = valeur; x.etats[libre] = OCCUPE; x.nb++;
          s.expliquer('`hacher(' + cle + ')` = ' + depart + '. Cases examinées : ' + chemin(depart, vus) + '. ' +
            (libre === depart ? 'La case ' + libre + ' était libre' : 'Première case libre : ' + libre) +
            ' ; ' + cle + ' y est rangée, `nb` = ' + x.nb + '.');
          return true; } },
      chercher: { params: ['Table *', 'int'], retour: 'int', pure: true, role: 'valeur associée à la clé, ou ABSENT (-1)',
        executer: function (s, t, cle) {
          var x = table(s, t), r = position(x, cle);
          s.signaler('lecture');
          if (r.p === -1) {
            s.expliquer('Cases examinées : ' + chemin(r.depart, r.n) + (r.n < TAILLE ? ' ; la dernière est `VIDE`' : ' ; tour complet') + ' : ' + cle + ' est absente, résultat `ABSENT` (-1).');
            return ABSENT;
          }
          s.expliquer('Cases examinées : ' + chemin(r.depart, r.n) + ' ; ' + cle + ' trouvée en case ' + r.p + ', valeur ' + x.valeurs[r.p] + '.');
          return x.valeurs[r.p]; } },
      supprimer: { params: ['Table *', 'int'], retour: 'bool', role: 'remplace la case de la clé par une pierre tombale',
        executer: function (s, t, cle) {
          var x = table(s, t), r = position(x, cle);
          if (r.p === -1) {
            s.signaler('refus');
            s.expliquer('Cases examinées : ' + chemin(r.depart, r.n) + ' ; ' + cle + ' est absente : rien à supprimer, `supprimer` renvoie `false`.');
            return false;
          }
          x.etats[r.p] = SUPPRIME; x.nb--;
          s.expliquer('La case ' + r.p + ' passe à `SUPPRIME` (pierre tombale), pas à `VIDE`. `nb` = ' + x.nb + '.');
          return true; } },
      sondages: { params: ['Table *', 'int'], retour: 'int', pure: true, role: 'nombre de cases examinées par chercher',
        executer: function (s, t, cle) {
          var x = table(s, t), r = position(x, cle);
          s.signaler('lecture');
          s.expliquer('Recherche de ' + cle + ' : cases ' + chemin(r.depart, r.n) + ', soit ' + r.n + ' case' + (r.n > 1 ? 's' : '') + ' examinée' + (r.n > 1 ? 's' : '') + '.');
          return r.n; } }
    },
    vue: function (hote, P) {
      var boite = P.el('div', 'lx-vue-table');
      hote.appendChild(boite);
      var NOMS = ['VIDE', 'OCCUPE', 'SUPPRIME'];
      function svg(x, nom) {
        var h = 36, haut = 34, l = [];
        l.push('<svg role="img" viewBox="0 0 340 ' + (haut + TAILLE * h + 34) + '" width="100%" aria-label="Table ' + nom + ' : ' + (x.nb === undefined ? 'non initialisée' : x.nb + ' clé(s) sur 7 cases') + '">');
        l.push('<text x="30" y="22" text-anchor="middle" font-size="16" fill="var(--_muted)">case</text>');
        l.push('<text x="120" y="22" text-anchor="middle" font-size="16" fill="var(--_muted)">état</text>');
        l.push('<text x="215" y="22" text-anchor="middle" font-size="16" fill="var(--_muted)">clé</text>');
        l.push('<text x="295" y="22" text-anchor="middle" font-size="16" fill="var(--_muted)">valeur</text>');
        for (var i = 0; i < TAILLE; i++) {
          var y = haut + i * h, e = x.etats[i];
          var fond = e === OCCUPE ? 'var(--_raised)' : 'var(--_sunk)';
          var trait = e === OCCUPE ? 'var(--_acc)' : e === SUPPRIME ? 'var(--_danger)' : 'var(--_rule)';
          l.push('<rect x="60" y="' + (y + 2) + '" width="275" height="' + (h - 4) + '" rx="4" fill="' + fond + '" stroke="' + trait + '" stroke-width="2"/>');
          l.push('<text x="30" y="' + (y + 24) + '" text-anchor="middle" font-size="16" font-family="var(--_mono)" fill="var(--_text)">' + i + '</text>');
          var etat = e === undefined ? '?' : NOMS[e] || String(e);
          l.push('<text x="120" y="' + (y + 24) + '" text-anchor="middle" font-size="16" font-family="var(--_mono)" fill="' + (e === SUPPRIME ? 'var(--_danger)' : e === OCCUPE ? 'var(--_text)' : 'var(--_muted)') + '">' + etat + '</text>');
          if (e === OCCUPE) {
            l.push('<text x="215" y="' + (y + 24) + '" text-anchor="middle" font-size="16" font-family="var(--_mono)" fill="var(--_text)">' + x.cles[i] + '</text>');
            l.push('<text x="295" y="' + (y + 24) + '" text-anchor="middle" font-size="16" font-family="var(--_mono)" fill="var(--_text)">' + x.valeurs[i] + '</text>');
          } else if (e === SUPPRIME) {
            l.push('<text x="255" y="' + (y + 24) + '" text-anchor="middle" font-size="16" fill="var(--_muted)">(ignorée)</text>');
          }
        }
        var bas = haut + TAILLE * h + 24;
        l.push('<text x="170" y="' + bas + '" text-anchor="middle" font-size="16" font-family="var(--_mono)" fill="var(--_text)">' + P.esc(nom) + '.nb = ' + (x.nb === undefined ? '?' : x.nb) + '</text>');
        l.push('</svg>');
        return l.join('');
      }
      return {
        afficher: function (e) {
          var v = null;
          if (e) e.appels.forEach(function (a) { a.variables.forEach(function (w) { if (!v && w.type === 'Table' && w.champs) v = w; }); });
          if (!v) { boite.innerHTML = '<p class="lx-lead">Aucune table déclarée pour l’instant.</p>'; return; }
          if (v.champs.nb === undefined && v.champs.etats.every(function (z) { return z === undefined; })) {
            boite.innerHTML = '<p class="lx-lead">Table <code>' + P.esc(v.nom) + '</code> déclarée mais pas initialisée : son contenu est indéterminé.</p>';
            return;
          }
          boite.innerHTML = svg(v.champs, v.nom);
        }
      };
    }
  };

  /* Variante du chapitre 3 : maillons de liste chaînée, sans table. */
  var NotionListe = Object.assign({}, Notion, {
    instructions: ['si', 'boucles', 'fonctions', 'memoire'],
    types: { Maillon: { cle: 'int', valeur: 'int', suivant: 'Maillon *' } },
    operations: {},
    vue: function (hote) { return Socle.Vues.liens(hote, { type: 'Maillon', valeur: 'cle', liens: ['suivant'], titre: 'Alvéole : liste de maillons' }); }
  });

  window.Notion = Notion;
  window.NotionListe = NotionListe;
})();
