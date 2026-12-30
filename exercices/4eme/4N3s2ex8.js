/*
 * 4N3s2ex8.js — « Calculs »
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
    id: '4N3s2ex8',
    titre: 'Calculs',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²', '^', 'inverse'] },
    get remarques() { return MEP.puissances4N3.REMARQUES_LIGNE; },
    messages: { faux: 'Corrige tes erreurs !' },
    // Questions 1 et 2 : les mêmes nombres.
    preparer: function (alea) { const l = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10]).sort(function (x, y) { return y - x; }); return { a: l[0], b: l[1], n: alea.entier(2, 5) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, r = function (a, b) { return alea.entier(a, b); }, u = P.puissance, D = P.detail, s = partie.serie, nom = 'ABCDEFGHIJ'.charAt(numero - 1);
      const L = function (x, op, y, details) { return P.ligne(nom, x, op, y, details.map(function (t) { return '=' + t; })); };
      let a, b, c, d, n, m, t;
      switch (numero) {
        case 1: return L('(' + s.a + '−' + s.b + ')^(' + s.n + ')', '', '', [s.a + '−' + s.b + ' = ' + (s.a - s.b), D(s.a - s.b, s.n)]);
        case 2: return L(u(s.a, s.n), '−', u(s.b, s.n), [D(s.a, s.n), D(s.b, s.n)]);
        case 3:
          do { a = r(2, 6); b = r(2, 8 - a); } while (a === b);
          n = r(2, 4);
          return L('(' + a + '×' + b + ')^(' + n + ')', '−', a + '×' + u(b, n), ['(' + a + '×' + b + ')^(' + n + ') = ' + D(a * b, n), a + '×' + u(b, n) + ' = ' + a + '×' + P.v(u(b, n)) + ' = ' + P.v(a + '×' + u(b, n))]);
        case 4:
          do { n = r(2, 5); m = r(2, 5); } while (n === m);
          do { a = r(2, 6); b = r(2, 8 - n); c = r(1, 5); d = r(1, 6 - c); } while (a === b || a * Math.pow(b, n) <= Math.pow(c + d, m));
          return L(a + '×' + u(b, n), '−', '(' + c + '+' + d + ')^(' + m + ')', [a + '×' + u(b, n) + ' = ' + a + '×' + P.v(u(b, n)) + ' = ' + P.v(a + '×' + u(b, n)), '(' + c + '+' + d + ')^(' + m + ') = ' + D(c + d, m)]);
        case 5:
          do { n = r(3, 6); m = alea.un([3, 5]); } while (n === m);
          a = r(2, 8 - n); b = '−' + r(2, 8 - m);
          return L('−' + u(a, n), '+', u(b, m), [D(a, n, true), D(b, m)]);
        case 6:
          n = r(3, 5); a = P.n(alea.signe() * r(10, 20)); b = '−' + r(2, 8 - n);
          return L(a, '−', u(b, n), [D(b, n)]);
        case 7:
          do { n = r(3, 6); m = r(3, 6); } while (n === m);
          do { a = r(1, 10); b = r(1, 10); } while (a === b || Math.abs(a - b) >= 10 - Math.max(m, n));
          return L('(' + a + '−' + b + ')^(' + n + ')', '−', '(' + b + '−' + a + ')^(' + m + ')', ['(' + a + '−' + b + ')^(' + n + ') = ' + D(P.n(a - b), n), '(' + b + '−' + a + ')^(' + m + ') = ' + D(P.n(b - a), m)]);
        case 8:
          a = r(1, 10); b = alea.un([2, 4, 5, 10]); n = r(2, 5);
          return L(u(a, n), '+', u(b, -1), [D(a, n), D(b, -1)]);
        case 9:
          t = alea.un([['0,25', ['2', '4']], ['0,5', ['0,5', '2', '4', '10', '20']], ['2', ['0,25', '0,5', '2', '5']], ['4', ['0,25', '0,5', '2,5']], ['5', ['0,2', '0,4', '2']], ['10', ['0,2', '0,4', '0,5', '2']]]);
          a = t[0]; b = alea.un(t[1]);
          return L(a + '×' + u(b, -1), '−', '(' + a + '×' + b + ')^(−1)', [a + '×' + u(b, -1) + ' = ' + a + '×' + P.v(u(b, -1)) + ' = ' + P.v(a + '×' + u(b, -1)), '(' + a + '×' + b + ')^(−1) = ' + D(P.v(a + '×' + b), -1)]);
        default:
          a = alea.un(['0,1', '0,25', '0,5', '2', '4', '5', '10']); b = '−' + alea.un(['0,1', '0,25', '0,5']); m = -alea.un([2, 4]);
          return L('−' + u(a, -1), '+', u(b, m), [D(a, -1, true), D(b, m)]);
      }
    },
    aide: function (zone) { MEP.puissances4N3.aideCalcul(zone); }
  };

  // Deux termes, puis le résultat : voir ligne() dans MEP.puissances4N3.
  exo.verifier = function (q, r) { return MEP.puissances4N3.controlerLigne(q, r).code; };
  exo.fautes = function (q, r) { return MEP.puissances4N3.controlerLigne(q, r).fautes; };
  ['solution', 'consigne', 'saisie', 'exemples'].forEach(function (nom) { exo[nom] = function (q, champ) { return MEP.puissances4N3[nom + 'Ligne'](q, champ); }; });
  exo.autresJustes = function (q) { return MEP.puissances4N3.autresLigne(q); };
  exo.explication = function (q) { return MEP.puissances4N3.expliquerLigne(q); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
