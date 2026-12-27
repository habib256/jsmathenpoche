/*
 * 6G6s4ex2.js — « Axes de symétrie et triangles »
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
      id: '6G6s4ex2',
      titre: 'Axes de symétrie et triangles',
      papier: 'points',
      remarques: { vide: 'Il faut tracer l’axe de symétrie du triangle !' },
      // Axe horizontal (questions 1 et 2), vertical (3 et 4), oblique dans un sens (5 à 7), puis dans l'autre (8 à 10).
      tirer: function (numero, alea) {
        if (numero < 5) { // demi-hauteur h et demi-base b, comme dans l'original : le milieu de la hauteur est sur un point
          const horizontal = numero < 3;
          let a, o, h, b;
          do { // jamais un triangle qui paraisse équilatéral
            a = alea.entier(3, 11); o = alea.entier(2, 6);
            const X = alea.entier(2, Math.min(a, 14 - a, 6)), Y = alea.entier(1, Math.min(o, 8 - o));
            h = horizontal ? X : Y; b = horizontal ? Y : X;
          } while (Math.abs(Math.hypot(2 * h, b) / (2 * b) - 1) < .15);
          return horizontal ? { sommets: [[a + h, o], [a - h, o + b], [a - h, o - b]], axes: [[[0, o], [14, o]]], sens: 'horizontal' }
            : { sommets: [[a, o - h], [a - b, o + h], [a + b, o + h]], axes: [[[a, 0], [a, 8]]], sens: 'vertical' };
        }
        const m = alea.parmi(2, [2, 3, 4, 5]), s = numero < 8 ? 1 : -1, l = alea.entier(0, 8 - Math.max(m[0], m[1])), c = alea.entier(0, 14 - Math.max(m[0], m[1])), S = [s > 0 ? c : 14 - c, l];
        return { sommets: [S, [S[0] + s * m[0], l + m[1]], [S[0] + s * m[1], l + m[0]]], axes: [[S, [S[0] + s, l + 1]]], sens: 'oblique' };
      },
      dessiner: function (q, g, place) {
        const P = q.sommets.map(function (p) { return place(p[0], p[1]); });
        MEP.formes([['polygone', q.sommets]])(g, place);
        MEP.g6.marquerEgalite(g, P[0], P[1]);
        MEP.g6.marquerEgalite(g, P[0], P[2]);
      },
      consigne: function () { return 'Trace l’axe de symétrie de ce triangle isocèle.'; },
      explication: function (q) { return 'L’axe est ' + q.sens + ' : c’est la médiatrice de la base. Il passe par le sommet commun aux deux côtés de même longueur.'; },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, T = [[2, 1], [0, 3], [4, 3]], U = [[10, 1], [8, 2], [9, 3]];
        g6.schemaQuadrillage(zone, 12, 4, 'points', 'Deux triangles isocèles et leur axe de symétrie', function (g, place) {
          [[T, [[2, 0], [2, 4]]], [U, [[11, 0], [7, 4]]]].forEach(function (x) {
            MEP.formes([['polygone', x[0]]])(g, place);
            const P = x[0].map(function (p) { return place(p[0], p[1]); });
            g6.marquerEgalite(g, P[0], P[1]); g6.marquerEgalite(g, P[0], P[2]);
            g6.dessinerAxes(g, place, [{ d: x[1] }]);
          });
        });
        zone.append(h('p', {}, 'Un triangle isocèle a un axe de symétrie : la médiatrice de sa base.'),
          h('p', {}, 'Cette droite passe par le sommet principal, commun aux deux côtés marqués du même signe. Elle est perpendiculaire à la base.'),
          h('p', {}, 'Si la base est horizontale, l’axe est vertical. Si la base est oblique et suit les diagonales du papier pointé, l’axe suit les diagonales de l’autre sens.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceTracerAxes(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
