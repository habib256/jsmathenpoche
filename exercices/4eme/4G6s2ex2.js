/*
 * 4G6s2ex2.js — « Reconnaître »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const GENRES = [['bissectrice'], ['bissectrice'], ['mediatrice'], ['mediatrice'], ['mediane', 'issue'], ['mediane', 'relative'], ['hauteur', 'issue'], ['hauteur', 'relative'], ['hauteur', 'issue', true], ['hauteur', 'relative', true]];
  const exo = {
    id: '4G6s2ex2',
    titre: 'Reconnaître',
    modules: ['choix', 'champs', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const F = MEP.fig4G6, g = GENRES[partie.serie[numero - 1]], k = alea.entier(0, 14), l = 'ABCDEFGHIJKLMNOPQ'.slice(k, k + 3).split('');
      const q = { nature: g[0], forme: g[1] || '', droite: '(d)', t: l.join(''), nom: l.join(''), l: l };
      for (;;) { // triangle nettement quelconque ; un angle obtus pour une hauteur extérieure
        const a = g[2] ? alea.entier(112, 125) : alea.entier(38, 78), b = g[2] ? alea.entier(22, 34) : alea.entier(38, 78), c = 180 - a - b;
        if (Math.min(Math.abs(a - b), Math.abs(b - c), Math.abs(a - c)) < 10 || c < 20 || (!g[2] && c > 78)) continue;
        const A = [0, 0], B = [100, 0], h = 100 / (1 / Math.tan(a * Math.PI / 180) + 1 / Math.tan(b * Math.PI / 180)), C = [h / Math.tan(a * Math.PI / 180), -h];
        const o = alea.melange(l), P = {};
        P[o[0]] = A; P[o[1]] = B; P[o[2]] = C;
        q.s = g[2] ? alea.un([o[1], o[2]]) : alea.un(o); // l'angle obtus est en o[0]
        q.P = F.tourner(P, g[2] && q.s === o[1] ? 180 + alea.entier(-12, 12) : alea.entier(-20, 20), alea.entier(0, 1) === 1);
        const f = F.codee(q.P, q.t, q.nature, q.s);
        if (!F.claire(f.points, q.t, f.forte[0], f.forte[1], q.nature, q.s) || !F.lisible(f.points, 640, 340, 48, 60)) continue;
        return q;
      }
    },
    temps: function (q) { return MEP.fig4G6.temps(q, q.l); },
    figure: function (q, zone) {
      const F = MEP.fig4G6;
      F.figure(zone, Object.assign(F.codee(q.P, q.t, q.nature, q.s), { forteNom: '(d)', marge: 48, titre: 'Triangle ' + q.nom + ' et droite (d) codée' }));
    },
    aide: function (zone) { MEP.fig4G6.aideDroites(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
