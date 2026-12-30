/*
 * 4N1s2ex5.js — « Multiplications (bis) »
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
    id: '4N1s2ex5',
    titre: 'Multiplications (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', incomplet: 'Il faut tout compléter !', oppose: function (q) { return 'Cette égalité est vraie, mais le carré de −' + q.n + ' est le produit de −' + q.n + ' par lui-même : écris ce produit !'; } },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { const R = MEP.relatifs4N1; return { e: R.permutation(alea, 10), f: R.permutation(alea, 10), g: alea.parmi(2, [1, 2, 3, 4, 5, 6, 7, 8, 9]) }; },
    tirer: function (numero, alea, partie) {
      if (numero > 8) return { n: partie.serie.g[numero - 9] };
      const e = partie.serie.e[numero - 1], f = partie.serie.f[numero - 1], R = MEP.relatifs4N1;
      const c = [[[10 * e], [f]], [[e], [100]], [[1000], [f, 1]], [[25], [2 * e]], [[5], [8 * alea.entier(1, 2)]], [[e, 1], [100]], [[1000], [e, 2]], [[100 * e], [1, 3]]][numero - 1];
      return { a: R.dec(c[0][0], c[0][1], alea.signe() < 0), b: R.dec(c[1][0], c[1][1], alea.signe() < 0) };
    },
    modele: function (q) {
      const R = MEP.relatifs4N1, f = R.op('×');
      if (!q.n) return { titre: 'Calcule.', virgule: true, lignes: [[MEP.nb(q.a).texte() + f + R.avecSigne(q.b) + ' = ', R.nombre('reponse', MEP.nb(q.a).fois(q.b))]] };
      return { titre: 'Écris le carré comme un produit de deux facteurs égaux, puis calcule.', simple: true, lignes: [['(−' + q.n + ')² = ', ['( ', R.nombre('f1', -q.n, 'Premier facteur'), ' )' + f], ['( ', R.nombre('f2', -q.n, 'Deuxième facteur'), ' )'], ' ', ['= ', R.nombre('carre', q.n * q.n)]]] };
    },
    verifier: function (q, r) {
      const R = MEP.relatifs4N1, m = exo.modele(q), c = R.verifier(m, r);
      return q.n && c === 'faux' && !R.fautes(m, { f1: r.f1.charAt(0) === '−' ? '99' : '−' + r.f1.replace('+', ''), f2: r.f2.charAt(0) === '−' ? '99' : '−' + r.f2.replace('+', ''), carre: r.carre }).length ? 'oppose' : c;
    },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    exemples: function (q) { return MEP.relatifs4N1.exemples(exo.modele(q)).filter(function (e) { return !q.n || !(e[0].f1 === String(q.n) && e[0].f2 === String(q.n) && e[0].carre === String(q.n * q.n)); }).concat(q.n ? [[{ f1: String(q.n), f2: String(q.n), carre: String(q.n * q.n) }, 'oppose']] : []); },
    explication: function (q) {
      return q.n ? 'Le carré d’un nombre est le produit de ce nombre par lui-même : (−' + q.n + ')² = (−' + q.n + ') × (−' + q.n + ') = ' + q.n * q.n + '. Le produit de deux nombres négatifs est positif.' : MEP.relatifs4N1.expliquer(q.a, '×', q.b, MEP.nb(q.a).fois(q.b));
    },
    aide: function (zone) { MEP.relatifs4N1.aideRegle(zone, '×', ['−300 × (+0,02) = −6 : signes contraires, et 300 × 0,02 = 6.', '−0,7 × (−1 000) = 700 : même signe, et 0,7 × 1 000 = 700.', '(−12)² = (−12) × (−12) = 144 : le carré d’un nombre est le produit de ce nombre par lui-même.']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
