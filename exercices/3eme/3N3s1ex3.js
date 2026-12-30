/*
 * 3N3s1ex3.js — « Décomposer en produit à facteurs carrés »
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
    id: '3N3s1ex3',
    titre: 'Décomposer en produit à facteurs carrés',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter les deux zones de réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', interet: 'Cette décomposition n’a pas grand intérêt ! Trouve autre chose !' },
    messages: { faux: 'Faux !' },
    // Nombre a × n², inférieur à 100, où a n'est pas un carré.
    preparer: function (alea) {
      return MEP.racines3N3.differents(10, function () {
        return MEP.racines3N3.jusqua(function () { return { n: alea.entier(2, 7), a: alea.entier(2, 10) }; }, function (x) { return x.a * x.n * x.n < 100 && x.a !== 4 && x.a !== 9; });
      }, function (x) { return x.n + ';' + x.a; });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ trous: numero < 7 ? 1 : 2 }, partie.serie[numero - 1]); },
    // [a, n] tels que a × n² = r, avec n > 1.
    decompositions: function (r) { const l = []; for (let n = 9; n > 1; n--) if (r % (n * n) === 0) l.push([r / (n * n), n]); return l; },
    verifier: function (q, r) {
      const c = MEP.racines3N3.temps(exo.decrire(q)).verifier(q, r);
      return c === 'juste' && q.trous === 2 && r.n === '1' ? 'interet' : c;
    },
    decrire: function (q) {
      const r = q.a * q.n * q.n, l = exo.decompositions(r), N = { v: q.n, max: 2, e: 'Nombre élevé au carré' };
      return {
        enonce: ['Complète l’égalité :', q.trous === 1 ? '$' + r + ' = ' + q.a + '×{n}²$' : '$' + r + ' = {a}×{n}²$'],
        att: q.trous === 1 ? { n: N } : { a: { v: q.a, max: 2, e: 'Premier facteur' }, n: N },
        accepte: q.trous === 1 ? null : function (x) { return Number(x.a) * Number(x.n) * Number(x.n) === r; },
        autres: q.trous === 1 ? [] : l.filter(function (d) { return d[1] !== q.n; }).map(function (d) { return { a: String(d[0]), n: String(d[1]) }; }),
        exemples: q.trous === 1 ? [] : [[{ a: String(r), n: '1' }, 'interet']],
        cor: ['$' + r + ' = ' + q.a + '×' + q.n * q.n + '$ donc $' + r + ' = ' + q.a + '×' + q.n + '²$.'].concat(q.trous === 1 ? [] : l.filter(function (d) { return d[1] !== q.n; }).map(function (d) { return 'Ou encore : $' + r + ' = ' + d[0] + '×' + d[1] * d[1] + '$ donc $' + r + ' = ' + d[0] + '×' + d[1] + '²$.'; }))
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Cherche un carré parfait qui divise le nombre : 4 ; 9 ; 16 ; 25 ; 36 ; 49…', 'Exemple avec 150 : $150 = 6×25$ et $25 = 5²$, donc $150 = 6×5²$.', 'Le nombre à écrire est celui que l’on élève au carré : 5, et non 25.']);
    }
  };
  // Le reste vient de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
