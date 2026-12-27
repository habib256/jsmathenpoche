/*
 * 6G1s2ex5.js — « Retrouver une droite, demi-droite ou un segment (ter) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Trois figures, d'après les mesures du fichier d'origine : noms, puis positions de gauche à droite.
  // « . » : bout sans nom. La ligne (rK) s'arrête au point M (fin).
  const FIGURES = [
    [['xABy', 10, 11, 188.9, 75.1, 427.1, 160.4, 679.9, 250.9], ['uACt', 17, 108, 188.9, 75.1, 331.3, 46.8, 525, 9], ['vCBw', 296, 5, 331.3, 46.8, 427.1, 160.4, 507.8, 255.9]],
    [['rKM', 75, 17, 197, 117, 295.5, 199.5], ['uPLw', 456, 3, 492, 60, 584.5, 205.5, 611, 248], ['sKPz', 22, 151, 197, 117, 492, 60, 686, 21], ['tMLx', 82, 194, 295.5, 199.5, 584.5, 205.5, 685, 209]],
    [['.PRT.', 62, 8, 258, 84, 339, 115, 476, 170, 687, 252], ['.URS.', 17, 209, 211, 154, 339, 115, 454, 81, 682, 16], ['.UP.', 171, 211, 211, 154, 258, 84, 311, 6], ['.ST.', 435, 10, 454, 81, 476, 170, 496, 250]]
  ];
  const definir = function () {
    const g1 = MEP.g1;
    const lignes = FIGURES.map(function (f) {
      return f.map(function (l) {
        const p = [];
        for (let k = 1; k < l.length; k += 2) p.push([l[k] * 0.9 + 36, l[k + 1] * 1.35 + 34]);
        return { noms: l[0].split('').map(function (n) { return n === '.' ? null : n; }), p: p, fin: l[0] === 'rKM' };
      });
    });
    // Chaque point est à l'intersection de deux lignes : on le recalcule, pour qu'il soit exactement sur les deux.
    const bouts = lignes.map(function (f) { return f.map(function (l) { return [l.p[0], l.p[l.p.length - 1]]; }); });
    lignes.forEach(function (f, n) {
      f.forEach(function (l, u) {
        l.noms.forEach(function (nom, k) { // une direction (minuscule) n'est pas un point
          f.forEach(function (m, v) { if (/[A-Z]/.test(nom || '') && u !== v && m.noms.indexOf(nom) >= 0) l.p[k] = g1.croisement(bouts[n][Math.min(u, v)], bouts[n][Math.max(u, v)]); });
        });
      });
    });
    return g1.repasserLigne({
      id: '6G1s2ex5',
      titre: 'Retrouver une droite, demi-droite ou un segment (ter)',
      preparer: function (alea) { return [3, 3, 4].reduce(function (r, n, f) { return r.concat(alea.parmi(n, lignes[f].map(function (l, k) { return k; })).map(function (k) { return [f, k]; })); }, []); },
      tirer: function (numero, alea, partie) {
        const f = partie.serie[numero - 1][0], k = partie.serie[numero - 1][1], l = lignes[f][k], parties = {};
        for (let i = 0; i < l.p.length; i++) for (let j = i + (f === 2 ? 2 : 1); j < l.p.length; j++) {
          const n = g1.nature(l, i, j);
          if (g1.ecritures(l, i, j).length) (parties[n] = parties[n] || []).push([i, j]);
        }
        const ij = alea.un(parties[alea.un(Object.keys(parties))]);
        return { lignes: lignes[f], ligne: k, i: ij[0], j: ij[1], ecriture: alea.un(g1.ecritures(l, ij[0], ij[1])), forme: 'signes' };
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
