/*
 * 4N3s3ex8.js — « Calcul mental avec des puissances (synthèse) »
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
    id: '4N3s3ex8',
    titre: 'Calcul mental avec des puissances (synthèse)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    get remarques() { return MEP.puissances4N3.REMARQUES_LIGNE; },
    messages: { faux: 'Corrige tes erreurs !' },
    // Trois calculs différents parmi les cinq premiers, puis deux parmi les trois derniers.
    preparer: function (alea) { return { cas: alea.parmi(3, [1, 2, 3, 4, 5]).concat(alea.parmi(2, [6, 7, 8])) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, r = function (a, b) { return alea.entier(a, b); }, u = P.puissance, D = P.detail, nom = 'ABCDE'.charAt(numero - 1);
      const L = function (x, op, y, details) { return P.ligne(nom, x, op, y, details.map(function (t) { return '=' + t; })); };
      const exposants = function (max) { let n, m; do { n = alea.signe() * r(1, max); m = alea.signe() * r(1, max); } while (n === m); return [n, m]; };
      let a, b, n, m, e;
      switch (partie.serie.cas[numero - 1]) {
        case 1:
          do { b = alea.un([1, 10]); n = alea.signe() * r(3, 5); } while (n < 0 && b === 10);
          a = P.n(alea.signe() * alea.un([1, 10]));
          return L(a, '−', u(b, n), [D(b, n)]);
        case 2: n = r(2, 4); return L(u(10, n), '−', u(1, n), [D(10, n), D(1, n)]);
        case 3: a = r(2, 4); n = r(2, 3); m = -r(1, 2); return L(u(a, n), '+', u(10, m), [D(a, n), D(10, m)]);
        case 4:
          n = r(2, 4); m = -r(0, 3); a = r(2, 9); b = alea.un([10, 100]);
          return L(a + '×' + u(10, n), '−', b + '×' + u(10, m), [a + '×' + u(10, n) + ' = ' + a + '×' + P.v(u(10, n)) + ' = ' + P.v(a + '×' + u(10, n)), b + '×' + u(10, m) + ' = ' + b + '×' + P.v(u(10, m)) + ' = ' + P.v(b + '×' + u(10, m))]);
        case 5:
          e = exposants(4); a = alea.un([1, 10]); b = a === 1 ? '−10' : '−1';
          return L('−' + u(a, e[0]), '+', u(b, e[1]), [D(a, e[0], true), D(b, e[1])]);
        case 6:
          e = exposants(3); a = alea.un(['−1', '−10']); b = a === '−1' ? '−10' : '−1';
          return L(u(a, e[0]), '−', u(b, e[1]), [D(a, e[0]), D(b, e[1])]);
        case 7:
          n = r(1, 2); m = -r(1, 2);
          return L('5^(' + n + ')×2^(' + P.n(m) + ')', '−', u(10, m + n), ['5^(' + n + ')×2^(' + P.n(m) + ') = ' + P.v(u(5, n)) + '×' + P.v(u(2, m)) + ' = ' + P.v(u(5, n) + '×' + u(2, m)), D(10, m + n)]);
        default:
          b = r(1, 3); a = P.n(alea.signe() * 10 - b); n = -r(1, 3); m = r(1, b === 3 ? 2 : 3); e = P.v(a + '+' + b);
          return L(a + '×' + u(b, m), '−', '(' + a + '+' + b + ')^(' + P.n(n) + ')', [a + '×' + u(b, m) + ' = ' + a + '×' + P.v(u(b, m)) + ' = ' + P.v(a + '×' + u(b, m)), '(' + a + '+' + b + ')^(' + P.n(n) + ') = ' + D(e, n)]);
      }
    },
    aide: function (zone) {
      MEP.puissances4N3.aideCalcul(zone);
      MEP.puissances4N3.aideDix(zone, 7, 7);
    }
  };

  // Deux termes, puis le résultat : voir ligne() dans MEP.puissances4N3.
  exo.verifier = function (q, r) { return MEP.puissances4N3.controlerLigne(q, r).code; };
  exo.fautes = function (q, r) { return MEP.puissances4N3.controlerLigne(q, r).fautes; };
  ['solution', 'consigne', 'saisie', 'exemples'].forEach(function (nom) { exo[nom] = function (q, champ) { return MEP.puissances4N3[nom + 'Ligne'](q, champ); }; });
  exo.autresJustes = function (q) { return MEP.puissances4N3.autresLigne(q); };
  exo.explication = function (q) { return MEP.puissances4N3.expliquerLigne(q); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
