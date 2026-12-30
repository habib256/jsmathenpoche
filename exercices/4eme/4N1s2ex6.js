/*
 * 4N1s2ex6.js — « Signe d’un produit de plusieurs facteurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Facteurs de chaque question : [plus petite valeur, plus grande valeur, rang de la dernière décimale].
  const PLANS = [
    [[2, 11], [2, 8], [13, 15]],
    [[26, 35], [2, 8], [13, 15], [23, 25]],
    [[20, 29, 1], [3, 9, 2], [200000, 200002, 3], [20, 49]],
    [[2, 11], [3, 9], [200, 499], [10, 109], [10, 29]],
    [[2, 92, 1, 10], [30, 36, 1], [200, 499], [10, 109], [10, 29], [20, 29, 2]],
    [[20, 23, 2], [30, 36, 1], [20, 319, 1], [10, 109], [100, 899], [7, 106, 2]],
    [[2, 32, 1, 10], [30, 36, 1], [2, 301, 2], [10, 19], [10, 99], [7, 106, 2], [7, 106]],
    [[2, 5], [3, 9], [2, 31], [10, 19], [10, 99], [7, 106, 2], [7, 16], [4, 8], [7, 9]]
  ];
  // Rang du facteur nul, quand il y en a un : question 6, 7 ou 8.
  const NUL = { 6: 3, 7: 1, 8: 6 };

  const exo = {
    id: '4N1s2ex6',
    titre: 'Signe d’un produit de plusieurs facteurs',
    essais: 1,
    modules: ['choix', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !', nul: 'Faux ! Regarde bien tous les facteurs !' },
    preparer: function (alea) { return alea.entier(6, 8); }, // la question où un facteur est nul
    tirer: function (numero, alea, partie) {
      if (numero > 8) { const n = numero === 9 ? alea.entier(16, 35) : alea.entier(7777, 8776); return { negatifs: n, impair: n % 2 === 1, nul: false }; }
      const nul = partie.serie === numero ? NUL[numero] : -1;
      let premier = 0;
      const facteurs = PLANS[numero - 1].map(function (f, i) {
        // question 8 : les facteurs de rang pair sont tous négatifs, comme dans l'original
        const negatif = numero === 8 && [1, 3, 5, 8].indexOf(i) >= 0 ? true : alea.signe() < 0;
        const pas = f[3] || 1;
        let n = f[0] + pas * alea.entier(0, Math.floor((f[1] - f[0]) / pas));
        if (numero === 1 && i < 2) { if (i && n === premier) n -= 1; premier = n; } // les deux premiers facteurs sont différents
        return i === nul ? '0' : MEP.relatifs4N1.dec(n, f[2], negatif);
      });
      const negatifs = facteurs.filter(function (t) { return t.charAt(0) === '-'; }).length;
      return { facteurs: facteurs, negatifs: negatifs, impair: negatifs % 2 === 1, nul: nul >= 0 };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : q.nul ? 'nul' : 'faux'; },
    solution: function (q) { return q.nul ? 'nul' : q.impair ? 'negatif' : 'positif'; },
    explication: function (q) {
      if (q.nul) return 'Un des facteurs est 0, donc le produit est égal à 0, quels que soient les signes des autres facteurs.';
      return (q.negatifs ? 'Il y a ' + (q.facteurs ? q.negatifs + ' facteur' + (q.negatifs > 1 ? 's' : '') + ' négatif' + (q.negatifs > 1 ? 's' : '') + ' : c’est' : 'exactement ' + MEP.nb(q.negatifs).texte() + ' facteurs négatifs : c’est') : 'Il n’y a aucun facteur négatif : 0 est') + ' un nombre ' + (q.impair ? 'impair' : 'pair') + ', donc ce produit est ' + (q.impair ? 'négatif' : 'positif') + '.';
    },
    consigne: function (q) {
      const h = MEP.html, R = MEP.relatifs4N1;
      if (!q.facteurs) return [h('p', {}, 'Un produit de facteurs non nuls comporte exactement ' + MEP.nb(q.negatifs).texte() + ' nombres négatifs.'), h('p', {}, 'Choisis la phrase vraie.')];
      return [h('p', {}, 'Choisis la phrase vraie, sans calculer le produit.'), h('p', { 'class': 'bilan' }, q.facteurs.map(function (f) { return MEP.nb(f).signe() ? R.avecSigne(f) : '0'; }).join(R.op('×')))];
    },
    saisie: { type: 'choix', choix: [['positif', 'Ce produit est strictement positif (plus grand que 0).'], ['negatif', 'Ce produit est strictement négatif (plus petit que 0).'], ['nul', 'Ce produit est égal à 0.']], colonnes: 1 },
    exemples: function (q) { return q.nul ? [['positif', 'nul'], ['negatif', 'nul']] : [[q.impair ? 'positif' : 'negatif', 'faux'], ['nul', 'faux']]; },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Regarde d’abord si un facteur est égal à 0 : dans ce cas, le produit est égal à 0. Sinon, compte les facteurs négatifs.', ['Si leur nombre est pair (0, 2, 4, 6…), le produit est positif.', 'Si leur nombre est impair (1, 3, 5, 7…), le produit est négatif.'],
        'Exemple : (−1) × (+5) × (−3) × (−1) a 3 facteurs négatifs. 3 est impair, donc ce produit est négatif.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
