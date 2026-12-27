/*
 * 6G6s4ex4.js — « Compléter par symétrie »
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
      id: '6G6s4ex4',
      titre: 'Compléter par symétrie',
      tirer: function (numero, alea) {
        const g6 = MEP.g6;
        let a, o, x, y;
        do { // demi-dimensions x et y ; jamais un triangle qui paraisse équilatéral
          a = alea.entier(3, 11); o = alea.entier(2, 6);
          const X = Math.min(a, 14 - a, 6), Y = Math.min(o, 8 - o);
          y = alea.entier(2, numero === 10 ? Math.min(X, Y) : Y);
          x = numero === 10 ? y : numero < 6 ? alea.entier(2, X) : alea.un([2, 3, 4, 5, 6].filter(function (n) { return n <= X && n !== y; }));
        } while (numero < 6 && Math.abs((numero < 3 ? Math.hypot(2 * x, y) / (2 * y) : Math.hypot(x, 2 * y) / (2 * x)) - 1) < .15);
        const V = { d: g6.droite('d1', a) }, H = { d: g6.droite('d2', o) };
        const g = a - x, d = a + x, h = o - y, b = o + y, q = { nature: numero < 6 ? 'triangle isocèle' : numero === 8 || numero === 9 ? 'losange' : numero === 10 ? 'carré' : 'rectangle' };
        const suite = function (l) { return l.slice(1).map(function (p, i) { return [l[i], p]; }); };
        if (numero < 3) { q.base = suite([[d, o], [g, b], [g, o]]); q.traits = suite([[g, o], [g, h], [d, o]]); q.axes = [H]; }
        else if (numero < 5) { q.base = suite([[a, h], [g, b], [a, b]]); q.traits = suite([[a, b], [d, b], [a, h]]); q.axes = [V]; }
        else if (numero === 5) { q.base = [[[a, h], [d, b]]]; q.traits = suite([[d, b], [g, b], [a, h]]); q.axes = [V]; }
        else if (numero === 6) { q.base = suite([[a, h], [d, h], [d, o]]); q.traits = suite([[a, h], [g, h], [g, b], [d, b], [d, o]]); q.axes = [V, H]; }
        else if (q.nature === 'losange') { q.base = [[[a, b], [g, o]]]; q.traits = suite([[g, o], [a, h], [d, o], [a, b]]); q.axes = [V, H]; }
        else {
          q.base = [[[a, h], [d, h]]]; q.traits = suite([[a, h], [g, h], [g, b], [d, b], [d, h]]); q.axes = [V, H];
          if (numero === 10) { // les deux diagonales, prolongées un peu au-delà du carré
            const k = Math.min(o, 8 - o, a, 14 - a);
            q.axes.push({ d: [[a - k, o - k], [a + k, o + k]] }, { d: [[a + k, o - k], [a - k, o + k]] });
          }
        }
        return q;
      },
      consigne: function (q) {
        const n = q.traits.length;
        return ['Termine la construction du ' + q.nature + ' en traçant ', MEP.html('strong', {}, 'exactement ' + MEP.g6.NOMBRES[n] + ' segments'), q.axes.length > 1 ? ' (en rouge et en pointillés : ses axes de symétrie).' : ' (en rouge et en pointillés : son axe de symétrie).'];
      },
      explication: function (q) { return 'Les sommets qui manquent sont les symétriques des sommets déjà placés, par rapport ' + (q.axes.length > 1 ? 'aux axes.' : 'à l’axe.'); },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6;
        g6.schemaQuadrillage(zone, 13, 4, 'points', 'Un point A et son symétrique B, par rapport à un axe vertical puis à un axe oblique', function (g, place) {
          const p = function (c, n) { MEP.formes([['point', c, n]])(g, place); };
          g6.dessinerAxes(g, place, [{ d: [[4, 0], [4, 4]] }, { d: [[8, 0], [12, 4]] }]);
          g6.fleches(g, place, [[[1, 2], [7, 2]], [[8, 3], [11, 0]]]);
          p([1, 2], 'A'); p([7, 2], 'B'); p([8, 3], 'A'); p([11, 0], '');
          MEP.texteSvg(g, place(11, 0)[0] + 20, place(11, 0)[1] + 4, 'B', 'lettre');
        });
        zone.append(h('p', {}, 'Cherche le symétrique de chaque sommet déjà placé : compte les intervalles jusqu’à l’axe, perpendiculairement à lui, puis comptes-en autant de l’autre côté.'),
          h('p', {}, 'S’il y a plusieurs axes, recommence avec chacun, puis joins les sommets.'),
          h('p', {}, 'Compte tes traits : un côté tracé d’un bout à l’autre compte pour un seul segment.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceSegments(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
