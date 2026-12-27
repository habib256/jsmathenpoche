/*
 * 6G6s1ex2.js — « Tracer des axes de symétrie »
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
      id: '6G6s1ex2',
      titre: 'Tracer des axes de symétrie',
      papier: 'carreaux',
      remarques: { vide: 'Il faut tracer l’axe de symétrie de la figure !' },
      // Axe vertical (question 1), horizontal (2, 5, 8), oblique dans un sens (3, 6, 9) ou dans l'autre (4, 7, 10).
      tirer: function (numero, alea) {
        const g6 = MEP.g6, nom = numero === 1 ? 'd1' : ['d3', 'd4', 'd2'][numero % 3];
        let d, cases;
        do { // quatorze cases et leurs symétriques, sans autre axe que celui voulu
          d = g6.droite(nom, nom === 'd1' ? alea.entier(4, 10) : alea.entier(2, 6));
          cases = g6.tirerCases(alea, 14, d);
          cases = cases.concat(cases.map(function (c) { return g6.imageCase(c, d); }));
        } while (g6.axesCases(cases) !== 1);
        return { cases: cases, axes: [d], style: numero < 5 ? 'quadrillage' : numero < 8 ? 'contours' : 'plein', sens: nom };
      },
      dessiner: function (q, g, place) { MEP.g6.dessinerCases(g, place, q.cases, q.style); },
      consigne: function (q) { return 'Trace l’axe de symétrie de la figure.' + (q.style === 'quadrillage' ? '' : ' Le quadrillage est caché, mais ton trait suit toujours ses coins.'); },
      explication: function (q) { return 'L’axe de symétrie est ' + { d1: 'vertical', d2: 'horizontal', d3: 'oblique', d4: 'oblique' }[q.sens] + ' : si l’on plie la figure le long de cette droite, les deux parties se superposent.'; },
      aide: function (zone) {
        const h = MEP.html, g6 = MEP.g6, d = [[4, 0], [4, 4]], demi = [[1, 0], [2, 1], [3, 1], [3, 2], [1, 3], [0, 2]];
        g6.schemaQuadrillage(zone, 9, 4, 'carreaux', 'Une figure faite de cases et son axe vertical', function (g, place) {
          g6.dessinerCases(g, place, demi.concat(demi.map(function (c) { return [7 - c[0], c[1]]; })), 'quadrillage');
          g6.dessinerAxes(g, place, [{ d: d }]);
        });
        zone.append(h('p', {}, 'Cherche une droite le long de laquelle la figure peut se plier en se superposant exactement.'),
          h('p', {}, 'Imagine le plus petit rectangle, ou le plus petit carré, qui contient toute la figure : essaie ses axes de symétrie, l’un après l’autre. Pense aussi aux diagonales du carré.'),
          h('p', {}, 'Pour vérifier un axe, choisis une case : sa symétrique, à la même distance de l’autre côté, doit être coloriée elle aussi.'));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceTracerAxes(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
