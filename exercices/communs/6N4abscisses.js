/*
 * 6N4abscisses.js — abscisses fractionnaires (6N4s1, exercices 6 et 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « droite-graduee » et « 6N4fractions ».
// q : { nom, den, debut, nombre, sol, entiers }. La droite a « nombre » intervalles de 1/den ; sa première graduation vaut
// debut/den ; le point vaut sol/den ; entiers : les nombres entiers écrits sous la droite.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const F = MEP.fractions, h = function (b, a, c) { return MEP.html(b, a, c); };
  const jamais = function () { return false; };
  const multiple = function (n) { return function (s) { return s % n === 0; }; };
  const impairSeul = function (autre) { return function (s) { return s % 2 === 0 || s % autre === 0; }; };

  // [dénominateur, début, nombre d'intervalles, entiers écrits, numérateur minimal, maximal, numérateurs écartés]
  const unite = function (den, exclu) { return [den, 0, den, [0, 1], 1, den - 1, exclu]; };
  const DEUX = [2, 0, 6, [0, 1, 2], 1, 5, multiple(2)], TROIS = [3, 0, 9, [1, 2, 3], 1, 8, multiple(3)], QUATRE = [4, 4, 12, [1, 2, 3], 5, 15, multiple(2)];
  const SERIES = [ // lire : six séries possibles pour les questions 1 à 3
    [unite(5, jamais), unite(8, multiple(2)), DEUX], [unite(6, impairSeul(3)), unite(9, multiple(3)), TROIS], [unite(7, jamais), unite(10, impairSeul(5)), QUATRE],
    [unite(8, multiple(2)), unite(12, impairSeul(3)), DEUX], [unite(5, jamais), unite(9, multiple(3)), TROIS], [unite(6, impairSeul(3)), unite(10, impairSeul(5)), QUATRE]
  ];
  const PLACER = [unite(6, jamais), unite(10, jamais), [4, 4, 12, [1, 2, 3], 5, 15, multiple(4)]];
  const SUITE = [ // questions 4 à 10
    [5, 2, 15, [1, 2, 3], 3, 16, multiple(5)], [6, 6, 20, [2, 3, 4], 7, 25, multiple(6)], [7, 3, 20, [1, 2, 3], 4, 22, multiple(7)], [8, 0, 23, [0, 1, 2], 1, 22, multiple(8)],
    [9, 0, 23, [0, 1, 2], 1, 22, multiple(9)], [10, 5, 30, [1, 2, 3], 6, 34, multiple(10)], [12, 8, 30, [1, 2, 3], 9, 37, multiple(12)]
  ];

  const A = MEP.abscisses = {
    serie: function (alea) { return alea.entier(0, SERIES.length - 1); },
    tirer: function (numero, alea, serie) { // serie absente : exercice « placer »
      const t = numero > 3 ? SUITE[numero - 4] : (serie === undefined ? PLACER : SERIES[serie])[numero - 1];
      const bas = serie === undefined && numero === 9 ? 5 : t[4], haut = serie === undefined && numero === 9 ? 33 : t[5];
      return { nom: 'ABCDEFGHIJ'[numero - 1], den: t[0], debut: t[1], nombre: t[2], entiers: t[3], sol: F.jusqua(function () { return alea.entier(bas, haut); }, function (s) { return !t[6](s); }) };
    },
    rang: function (q) { return q.sol - q.debut; },
    dessin: function (q, montrer) {
      const grandes = {};
      for (let r = 0; r <= q.nombre; r++) {
        const e = (q.debut + r) / q.den;
        if (e % 1 === 0) grandes[r] = q.entiers.indexOf(e) < 0 ? '' : String(e);
      }
      return { graduations: q.nombre, grandes: grandes, fixes: montrer ? [{ rang: A.rang(q), nom: q.nom }] : [] };
    },
    simple: function (q) { const g = F.pgcd(q.sol, q.den); return [q.sol / g, q.den / g]; },
    expliquer: function (q, placer) {
      const s = A.simple(q), reduite = s[1] !== q.den, k = Math.max(q.entiers[0], Math.floor(q.sol / q.den)), e = Math.abs(q.sol - k * q.den), egales = [F.fr(s[0], s[1]), ' = ', F.fr(q.sol, q.den)];
      const l = ['Entre deux entiers qui se suivent, il y a ' + q.den + ' intervalles égaux : chaque intervalle vaut ', F.fr(1, q.den), '. '];
      if (placer && reduite) l.push(F.ensemble(egales), '. ');
      if (k) l.push(F.ensemble([k + ' = ', F.fr(k * q.den, q.den)]), '. ');
      l.push(q.nom + ' est ' + e + (e > 1 ? ' intervalles ' : ' intervalle ') + (q.sol < k * q.den ? 'avant ' : 'après ') + k + ' : son abscisse est ', F.fr(q.sol, q.den));
      return l.concat(!placer && reduite ? [' (ou ', F.fr(s[0], s[1]), ').'] : ['.']);
    },
    // Exemple pris hors des tirages : une droite partagée en quarts, de 5 à 7.
    aide: function (zone, placer) {
      const fr = F.fr;
      zone.append(F.p(placer ? ['Exemple : placer le point K d’abscisse ', fr(11, 2), '.'] : 'Exemple : lire l’abscisse du point K.'));
      MEP.dessinerDroite(zone, { graduations: 9, grandes: { 0: '5', 4: '6', 8: '7' }, fixes: [{ rang: placer ? 2 : 3, nom: 'K' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, [
        ['On compte les intervalles entre 5 et 6 : il y en a 4. Chaque intervalle vaut ', fr(1, 4), '.'],
        placer ? ['On écrit la fraction avec le dénominateur 4 : ', F.ensemble([fr(11, 2), ' = ', fr(22, 4)]), '.'] : null,
        ['On écrit l’entier 5 avec le dénominateur 4 : 5 × 4 = 20, donc ', F.ensemble(['5 = ', fr(20, 4)]), '.'],
        placer ? ['De 20 à 22, il y a 2 : K est 2 intervalles après 5.'] : ['K est 3 intervalles après 5 : 20 + 3 = 23. L’abscisse de K est ', fr(23, 4), '.']
      ].filter(Boolean).map(function (t) { return h('li', {}, t); })), F.p('Si le 0 est sur la droite, on peut compter les intervalles à partir de 0.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
