/*
 * 3N1s4ex2.js — « Déterminations à partir de décompositions »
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
    id: '3N1s4ex2',
    titre: 'Déterminations à partir de décompositions',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', diviseur: 'Faux ! Ton nombre est bien un diviseur commun, mais ce n’est pas le plus grand.' },
    preparer: function (alea) { return alea.melange([2, 3, 5, 7, 11, 13, 17]); },
    // x et y : décompositions, listes de [facteur premier, exposant].
    tirer: function (numero, alea, partie) {
      const f = partie.serie, s = function (l) { return l.map(function (i) { return [f[i], 1]; }); };
      const fixes = [[[1, 2, 3], [4, 5, 6]], [[1, 3, 2], [1, 4, 5]], [[6, 1, 3], [0, 6, 5]], [[2, 4, 1], [0, 3, 2]], [[5, 6, 2], [5, 6, 1]], [[4, 3, 5], [3, 0, 4]], [[1, 2, 0], [6, 1, 2]]];
      if (numero < 8) return { numero: numero, x: s(fixes[numero - 1][0]), y: s(fixes[numero - 1][1]) };
      const p = alea.parmi(2, [2, 3, 4, 5]), r = alea.parmi(2, [2, 3, 4, 5]), g = alea.parmi(3, numero === 9 ? [3, 5, 7, 11, 13] : [3, 5, 7]);
      return numero === 8 ? { numero: 8, x: [[2, p[0]], [3, 1], [13, 1]], y: [[2, p[1]], [7, 1], [17, 1]] }
        : numero === 9 ? { numero: 9, x: [[2, p[0]], [g[0], 1], [g[1], 1]], y: [[2, p[1]], [g[0], 1], [g[2], 1]] }
          : { numero: 10, x: [[2, p[0]], [g[0], r[0]], [g[1], 1]], y: [[2, p[1]], [g[0], r[1]], [g[2], 1]] };
    },
    valeur: function (l) { return l.reduce(function (n, f) { return n * Math.pow(f[0], f[1]); }, 1); },
    ecrire: function (l) { return l.map(function (f) { return f[0] + (f[1] > 1 ? '^(' + f[1] + ')' : ''); }).join('×'); },
    communs: function (q) {
      return q.x.map(function (f) { const g = q.y.filter(function (h) { return h[0] === f[0]; })[0]; return g && [f[0], Math.min(f[1], g[1])]; }).filter(function (f) { return f; });
    },
    attendu: function (q) { return { g: [exo.valeur(exo.communs(q)), 'PGCD', { max: 6 }] }; },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, x = A.n(exo.valeur(q.x)), y = A.n(exo.valeur(q.y));
      return A.ps(['$' + x.replace(/\s/g, ' ') + '=' + exo.ecrire(q.x) + '$', '$' + y.replace(/\s/g, ' ') + '=' + exo.ecrire(q.y) + '$', 'Ces deux nombres sont écrits sous une forme appelée « décomposition en produit de facteurs premiers ». À partir de ces décompositions, tu peux facilement déduire leur PGCD.', 'PGCD(' + x + ' ; ' + y + ') = {g}'], champ);
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) {
      const c = MEP.arithmetique3N1.juger(r, exo.attendu(q)).code, v = Number(r.g);
      return c === 'faux' && v > 0 && exo.valeur(q.x) % v === 0 && exo.valeur(q.y) % v === 0 ? 'diviseur' : c;
    },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(exo.communs(q).length ? [[{ g: '1' }, 'diviseur']] : []); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, c = exo.communs(q), v = exo.valeur(c);
      if (!c.length) return A.ps(['Les deux décompositions n’ont aucun facteur premier commun : le seul diviseur commun est 1, donc le PGCD est 1. Les deux nombres sont premiers entre eux.']);
      return A.ps(['Facteurs premiers communs aux deux décompositions : ' + c.map(function (f) { return f[0]; }).join(' ; ') + '.' + (q.numero > 7 ? ' On prend pour chacun le plus petit des deux exposants.' : ''), 'PGCD = $' + exo.ecrire(c) + (c.length > 1 || c[0][1] > 1 ? '=' + v : '') + '$']);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Le PGCD est le produit de tous les facteurs premiers communs aux deux décompositions, chacun pris avec le plus petit des deux exposants.'),
        A.p('Exemple : $1900=2^(2)×5^(2)×19$ et $4600=2^(3)×5^(2)×23$.'),
        A.p('Facteurs communs : 2, avec l’exposant 2, et 5, avec l’exposant 2. Donc PGCD(1900 ; 4600) = $2^(2)×5^(2)=100$.'),
        A.p('S’il n’y a aucun facteur premier commun, les nombres sont premiers entre eux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
