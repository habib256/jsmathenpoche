/*
 * 6G6s4ex3.js — « Axes de symétrie et quadrilatères »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6quadrillage']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s4ex3',
      titre: 'Axes de symétrie et quadrilatères',
      papier: 'points',
      plusieurs: true,
      remarques: { vide: 'Trace au moins un axe avant de valider !' },
      tirer: function (numero, alea) {
        const a = alea.entier(3, 11), o = alea.entier(2, 6), X = Math.min(a, 14 - a, 6), Y = Math.min(o, 8 - o), H = [[0, o], [14, o]], V = [[a, 0], [a, 8]];
        const D = [[a, o], [a + 1, o + 1]], E = [[a, o], [a + 1, o - 1]];
        if (numero < 3) { // cerf-volant : axe vertical, puis horizontal
          const v = numero === 1, u = alea.entier(2, v ? X : Y), l = v ? alea.parmi(2, [1, 2, 3, 4, 5, 6].filter(function (n) { return n <= Y; })) : alea.parmi(2, [1, 2, 3, 4, 5, 6].filter(function (n) { return n <= X; }));
          return { nature: 'cerf-volant', sommets: v ? [[a, o - l[0]], [a + u, o], [a, o + l[1]], [a - u, o]] : [[a + l[0], o], [a, o + u], [a - l[1], o], [a, o - u]], axes: [v ? V : H] };
        }
        if (numero === 5 || numero === 6) { // rectangle incliné à 45°, de centre (a, m)
          const m = alea.entier(3, 5);
          return { nature: 'rectangle', sommets: [[a + 1, m - 3], [a + 3, m - 1], [a - 1, m + 3], [a - 3, m + 1]], axes: [[[a, m], [a + 1, m + 1]], [[a, m], [a + 1, m - 1]]] };
        }
        const y = alea.entier(2, numero > 8 ? Math.min(X, Y) : Y), x = numero > 8 ? y : alea.un([2, 3, 4, 5, 6].filter(function (n) { return n <= X && n !== y; }));
        if (numero === 7 || numero === 8) return { nature: 'losange', sommets: [[a + x, o], [a, o + y], [a - x, o], [a, o - y]], axes: [H, V] };
        const q = { nature: numero > 8 ? 'carré' : 'rectangle', sommets: [[a - x, o - y], [a + x, o - y], [a + x, o + y], [a - x, o + y]], axes: [H, V] };
        if (numero > 8) q.axes.push(D, E);
        return q;
      },
      dessiner: function (q, g, place) { MEP.formes([['polygone', q.sommets]])(g, place); },
      consigne: function (q) { return ['Trace ', MEP.html('strong', {}, 'tous'), ' les axes de symétrie de ce ' + q.nature + '.']; },
      explication: function (q) {
        return { 'cerf-volant': 'Un cerf-volant a un seul axe de symétrie : la diagonale qui joint les sommets communs aux côtés de même longueur.', rectangle: 'Un rectangle a deux axes de symétrie : les médiatrices de ses côtés.',
          losange: 'Un losange a deux axes de symétrie : ses diagonales.', carré: 'Un carré a quatre axes de symétrie : les médiatrices de ses côtés et ses deux diagonales.' }[q.nature];
      },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6;
        g6.schemaQuadrillage(zone, 14, 4, 'points', 'Un rectangle avec les médiatrices de ses côtés, puis un losange avec ses diagonales', function (g, place) {
          MEP.formes([['polygone', [[1, 1], [5, 1], [5, 3], [1, 3]]], ['polygone', [[8, 2], [11, 1], [14, 2], [11, 3]]]])(g, place);
          g6.dessinerAxes(g, place, [{ d: [[3, 0], [3, 4]] }, { d: [[0, 2], [6, 2]] }, { d: [[11, 0], [11, 4]] }, { d: [[7, 2], [14.5, 2]] }]);
        });
        zone.append(h('ul', {}, ['Rectangle : deux axes, les médiatrices de ses côtés. Ses diagonales ne sont pas des axes.', 'Losange : deux axes, ses diagonales.',
          'Carré : c’est à la fois un rectangle et un losange. Combine les deux.', 'Cerf-volant : un seul axe, une de ses diagonales.'].map(function (t) { return h('li', {}, t); })),
          h('p', {}, 'Un trait en trop ? Touche « Gomme », puis le trait.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceTracerAxes(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
