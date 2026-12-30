/*
 * 3N3s8ex5.js — « Avec résolution préalable »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '3N3s8ex5',
    titre: 'Avec résolution préalable',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'signe']); },
    tirer: function (numero, alea) {
      const R = MEP.radicaux3N3s7, t = [alea.entier(2, 10), alea.entier(2, 10)];
      const carre = function (x) { return x > 0 && Math.sqrt(x) % 1 === 0; };
      const b = function (n) { return alea.entier(2, n); };
      // ax²+b = cx²+d
      const q = R.jusqua(function () {
        const a = b(10), c = b(10);
        return { 1: { a: 1, b: b(99), c: 0, d: b(99) }, 2: { a: 1, b: -b(99), c: 0, d: b(99) }, 3: { a: a, b: 0, c: 0, d: b(299) }, 4: { a: a, b: b(299), c: 0, d: b(299) }, 5: { a: a, b: -b(299), c: 0, d: b(299) },
          6: { a: a, b: b(299), c: c, d: b(299) }, 7: { a: a, b: -b(99), c: c, d: b(199) }, 8: { a: a, b: b(99), c: c, d: -b(199) }, 9: { a: a, b: -b(99), c: c, d: -b(199) }, 10: { a: a, b: b(99), c: c, d: 0 } }[numero];
      }, function (q) { return q.a !== q.c && (numero === 10 || (numero !== 5 || q.d > -q.b) && carre((q.d - q.b) / (q.a - q.c)) && (numero !== 3 || q.a !== q.d)); });
      if (numero === 10) q.d = q.b;
      return Object.assign(q, { numero: numero, ordre: alea.melange([0, 1, 2]) });
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, E = MEP.equations3N3s7, k = q.a - q.c, d = q.d - q.b, v = d / k, gauche = E.poly(q.a, 0, q.b), droite = E.poly(q.c, 0, q.d);
      const o = E.carre(v, String(Math.sqrt(v))), lignes = [];
      const calcul = (R.n(q.d) + (q.b > 0 ? '−' : '+') + Math.abs(q.b));
      if (q.c) lignes.push('$' + E.poly(q.a, 0, 0) + '−' + E.poly(q.c, 0, 0) + ' = ' + calcul + '$, donc $' + E.poly(k, 0, 0) + ' = ' + R.n(d) + '$');
      else if (q.b) lignes.push('$' + E.poly(q.a, 0, 0) + ' = ' + calcul + ' = ' + R.n(d) + '$');
      if (k !== 1 && v) lignes.push('$x² = ' + (k < 0 ? R.n(d) + '/(' + R.n(k) + ')' : d + '/' + k) + ' = ' + v + '$');
      if (k !== 1 && !v) lignes.push('$x² = 0$');
      o.bilan = lignes.concat(o.bilan);
      o.enonce = ['On veut résoudre l’équation $' + gauche + ' = ' + droite + '$.'];
      o.ordre = q.ordre;
      return E.resoudre(o);
    },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['On commence par isoler $x²$, comme dans une équation du premier degré, pour obtenir une équation de la forme $x² = a$.',
        'Exemple : $7x²−30 = 4x²+333$', '$7x²−4x² = 333+30$', '$3x² = 363$', '$x² = 363/3 = 121$', 'Cette équation a deux solutions : $11$ et $−11$.',
        'Rappel : $x² = a$ n’a aucune solution si $a$ est strictement négatif, a une seule solution si $a = 0$, et deux solutions opposées si $a$ est strictement positif.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
