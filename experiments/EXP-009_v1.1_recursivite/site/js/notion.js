/* Description de la notion pour le moteur de simulation du socle.
   La seule opération fournie, ajouter_tete, reproduit exactement code/liste.c.
   Toutes les fonctions récursives sont écrites dans les programmes eux-mêmes. */
(function () {
  'use strict';

  function vueAppels(hote) {
    return Socle.Vues.appels(hote, { titre: 'Pile d’appels' });
  }

  /* Vue du chapitre 6 : la pile d'appels et la liste chaînée côte à côte. */
  function vueListe(hote) {
    var a = Socle.Vues.appels(hote, { titre: 'Pile d’appels' });
    var l = Socle.Vues.liens(hote, { type: 'Maillon', valeur: 'valeur', liens: ['suivant'], titre: 'Maillons sur le tas' });
    return {
      afficher: function (e) { a.afficher(e); l.afficher(e); },
      reussir: function () { if (a.reussir) a.reussir(); if (l.reussir) l.reussir(); }
    };
  }

  var base = {
    entete: 'liste.h',
    inclut: [],   /* liste.h n'inclut aucun en-tête standard : chaque programme inclut les siens */
    constantes: {},
    instructions: ['si', 'fonctions'],
    types: { Maillon: { valeur: 'int', suivant: 'Maillon *' } },
    operations: {
      ajouter_tete: {
        params: ['Maillon *', 'int'], retour: 'Maillon *',
        role: 'crée un maillon contenant la valeur, placé devant la liste, et renvoie la nouvelle tête',
        executer: function (s, liste, valeur) {
          var m = s.allouer('Maillon');
          m.champs.valeur = valeur;
          m.champs.suivant = liste;   /* null pour une liste vide */
          s.expliquer('`ajouter_tete` réserve un maillon (n° ' + m.id + ') qui contient ' + valeur +
            ' et pointe vers ' + (liste ? 'l’ancienne tête' : '`NULL`') + '.');
          return m;
        }
      }
    },
    vue: vueAppels
  };

  window.Notion = base;
  /* variantes demandées par certains chapitres */
  window.NotionBoucles = Object.assign({}, base, { instructions: ['si', 'boucles', 'fonctions'] });
  window.NotionListe = Object.assign({}, base, { instructions: ['si', 'fonctions', 'memoire'], vue: vueListe });
})();
