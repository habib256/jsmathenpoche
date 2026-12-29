/*
 * 5G1s6ex1.js — « Symétries dans un quadrillage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g6 = MEP.g6, gc = MEP.gc;
    const imageDe = function (q, c, qui) { return qui === 'A' || qui === 'B' ? gc.imageCase(c, q[qui]) : g6.imageCase(c, g6.droite(qui, q[qui])); };
    const exo = gc.exerciceCases({
      id: '5G1s6ex1',
      titre: 'Symétries dans un quadrillage',
      messages: {
        autre: function (q) { return 'Attention, on demande la symétrie par rapport ' + (q.qui.length > 1 ? 'à la droite (' + q.qui + ')' : 'au point ' + q.qui) + ' !'; },
        faux: function (q, r) { return g6.erreurs(exo.mauvaises(q, r)); }
      },
      // Deux centres possibles A et B, deux axes possibles (d1) et (d2) : un seul sert, tiré au hasard.
      tirer: function (numero, alea) {
        const q = { qui: alea.un(['A', 'B', 'd1', 'd2']), A: [alea.entier(4, 10), alea.entier(3, 5)] };
        do { q.B = [alea.entier(4, 10), alea.entier(3, 5)]; } while (q.A[0] === q.B[0] || q.A[1] === q.B[1]);
        do { q.d1 = alea.entier(4, 10); } while (q.d1 === q.A[0] || q.d1 === q.B[0]);
        q.d2 = alea.un([2, 3, 4, 5, 6].filter(function (y) { return y !== q.A[1] && y !== q.B[1]; }));
        q.cases = gc.tirerCases(alea, 5, function (c) { return imageDe(q, c, q.qui); });
        return q;
      },
      imageDe: function (q, c) { return imageDe(q, c, q.qui); },
      autre: function (q, r) {
        return ['A', 'B', 'd1', 'd2'].some(function (n) { return n !== q.qui && MEP.ecrireCases(q.cases.map(function (c) { return imageDe(q, c, n); })) === exo.siennes(q, r).join(' '); }) ? 'autre' : 'faux';
      },
      dessiner: function (q, g, place, pleines) {
        g6.dessinerAxes(g, place, ['d1', 'd2'].map(function (n) { return { nom: n, d: g6.droite(n, q[n]) }; }));
        ['A', 'B'].forEach(function (n) { gc.dessinerCentre(g, place, q[n], n, gc.coinLibre(q[n], pleines)); });
      },
      consigne: function (q) {
        return ['Colorie le minimum de cases pour que ' + (q.qui.length > 1 ? 'la droite (' : 'le point '), MEP.html('strong', {}, q.qui), q.qui.length > 1 ? ') soit un axe de symétrie de la figure finale.' : ' soit un centre de symétrie de la figure finale.'];
      },
      aide: function (zone) {
        gc.aideCases(zone);
        g6.schemaQuadrillage(zone, 11, 4, 'carreaux', 'Deux cases et leurs symétriques par rapport à une droite verticale', function (g, place) {
          const d = [[5, 0], [5, 4]], c = [[1, 0], [3, 2]];
          g6.dessinerCases(g, place, c, 'quadrillage');
          c.forEach(function (x) { const i = g6.imageCase(x, d), a = place(i[0], i[1]); MEP.svg('rect', { 'class': 'marque pleine', x: a[0] + 3, y: a[1] + 3, width: 34, height: 34 }, g); });
          g6.dessinerAxes(g, place, [{ d: d }]);
          g6.fleches(g, place, c.map(function (x) { const i = g6.imageCase(x, d); return [[x[0] + .5, x[1] + .5], [i[0] + .5, i[1] + .5]]; }));
        });
        MEP.g5.puces(zone, ['Pour un axe, compte les carreaux jusqu’à la droite, perpendiculairement à elle, puis autant de l’autre côté.', 'Relis bien le nom demandé : un point (demi-tour) ou une droite (pliage).']);
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
