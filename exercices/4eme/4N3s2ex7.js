/*
 * 4N3s2ex7.js — « Signes et puissances »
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
    id: '4N3s2ex7',
    titre: 'Signes et puissances',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Avec et sans parenthèses, une question sur deux ; les questions 1 et 2, puis 7 et 8, ont le même nombre et le même exposant.
    preparer: function (alea) {
      const e = alea.entier, d = function () { return MEP.saisi(MEP.decimal(10 * e(0, 9) + e(1, 9), 1)); };
      const a = [String(e(3, 10)), d(), d(), String(e(3, 10)), d()];
      return { par: e(0, 1), a: [a[0], a[0], a[1], a[2], '', '', a[3], a[3], a[4]], n: [0, 0, e(2, 5), e(5, 9), 0, 0, 0, 0, -e(2, 5)], x: e(2, 5), y: -e(2, 5) };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie;
      if (numero === 6) return { a: String(alea.entier(1, 10)), n: -alea.entier(3, 8), forme: 'positif' };
      if (numero % 5) return { a: s.a[numero - 1], n: numero < 3 ? s.x : numero === 7 || numero === 8 ? s.y : s.n[numero - 1], forme: (numero + s.par) % 2 ? 'dedans' : 'devant' };
      let f;
      do f = MEP.divisions4N2.reduire([alea.entier(1, 9), alea.entier(2, 10)]); while (f[1] === 1);
      return { a: f[0] + '/' + f[1], n: alea.entier(2, 5) * (numero === 10 ? -1 : 1), forme: alea.un(['dedans', 'devant']) };
    },
    ecrire: function (q) {
      const n = '^(' + MEP.puissances4N3.n(q.n) + ')', f = /\//.test(q.a);
      return q.forme === 'positif' ? q.a + n : q.forme === 'devant' ? '−' + MEP.puissances4N3.base(q.a) + n : '(' + (f ? '(−' + q.a.replace('/', ')/') : '−' + q.a) + ')' + n;
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.forme === 'positif' || q.forme === 'dedans' && q.n % 2 === 0 ? 'positif' : 'negatif'; },
    exemples: function (q) { return [[exo.solution(q) === 'positif' ? 'negatif' : 'positif', 'faux']]; },
    consigne: function (q) { return MEP.puissances4N3.corps(['Le nombre $' + exo.ecrire(q) + '$ est…']); },
    saisie: { type: 'choix', choix: [['positif', 'positif'], ['negatif', 'négatif']], colonnes: 2 },
    explication: function (q) {
      const P = MEP.puissances4N3, x = '$' + exo.ecrire(q) + '$', n = Math.abs(q.n), inverse = q.n < 0 ? 'C’est l’inverse d’un produit de ' : 'C’est un produit de ';
      if (q.forme === 'positif') return P.corps([inverse + n + ' facteurs positifs : ' + x + ' est positif.']);
      if (q.forme === 'devant') return P.corps(['L’exposant ne porte pas sur le signe − : ' + x + ' est l’opposé de $' + P.puissance(q.a, q.n) + '$, qui est positif. Donc ' + x + ' est négatif.']);
      return P.corps([inverse + n + ' facteurs négatifs. ' + n + ' est un nombre ' + (n % 2 ? 'impair' : 'pair') + ' : ' + x + ' est ' + (n % 2 ? 'négatif.' : 'positif.')]);
    },
    aide: function (zone) { MEP.puissances4N3.aideSigne(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
