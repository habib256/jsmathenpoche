/*
 * 3N2s7ex1.js — « Équations de degré 2 (niveau 2) »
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
    id: '3N2s7ex1',
    titre: 'Équations de degré 2 (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations'],
    get remarques() { return MEP.equations3N2.REMARQUES; },
    get messages() { return MEP.equations3N2.MESSAGES; },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, E = MEP.equations3N2, M = MEP.lignesLitterales, s = F.s, p = F.p, n = function (k) { return String(k).replace('-', '−'); };
      const q = function (e, lignes, facteurs, sol) {
        return { e: e, s: sol, facteurs: facteurs, etapes: ['On transforme l’équation pour obtenir $0$ dans le membre de droite, puis on factorise :'].concat(lignes.map(function (l) { return '$' + l + '=0$'; })),
          note: 'Pense à transformer l’équation en une équation du type $A×B=0$.' + (numero === 5 ? ' Commence par factoriser le membre de gauche.' : '') + ' Donne des valeurs exactes : un nombre entier, un nombre décimal ou une fraction simplifiée.' };
      };
      if (numero === 1) { const t = F.paire(alea, 2, 9, 2, 9), a = t[0], b = t[1]; return q(a * a + 'x² = ' + b * b, [a * a + 'x²−' + b * b, p(a, -b) + p(a, b)], [s(a, -b), s(a, b)], [E.quotient(b, a), E.quotient(-b, a)]); }
      if (numero === 2) {
        const t = F.paire(alea, 2, 5, 2, 9, function (c) { return c[1] < 9; }), a = t[0], b = t[1], c = alea.entier(b + 1, 9);
        return q(p(a, -b) + '² = ' + c * c, [p(a, -b) + '²−' + c + '²', '[' + p(a, -b) + '−' + c + '][' + p(a, -b) + '+' + c + ']', p(a, -b - c) + p(a, c - b)], [s(a, -b - c), s(a, c - b)], [E.quotient(b + c, a), E.quotient(b - c, a)]);
      }
      if (numero === 3) { const a = alea.un([3, 5, 7, 9]), b = F.autre(alea, 1, 9, [a]); return q('x²−' + a + 'x+' + b + ' = ' + b, ['x²−' + a + 'x', 'x' + p(1, -a)], ['x', s(1, -a)], ['0', String(a)]); }
      const a = alea.entier(2, numero === 5 ? 8 : 9), trinome = function (k) { return M.S([[1, 'x²'], [2 * k * a, 'x'], [a * a, '']]); };
      if (numero === 4) return q('x²−' + 2 * a + 'x = −' + a * a, [trinome(-1), p(1, -a) + '²'], [s(1, -a)], [String(a)]);
      const c = alea.entier(a + 1, 9);
      return q(trinome(1) + ' = ' + c * c, [p(1, a) + '²−' + c + '²', '[' + p(1, a) + '−' + c + '][' + p(1, a) + '+' + c + ']', p(1, a - c) + p(1, a + c)], [s(1, a - c), s(1, a + c)], [n(c - a), n(-a - c)]);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On soustrait ou on ajoute un même nombre aux deux membres pour obtenir $0$ à droite. Ensuite, on factorise le membre de gauche.',
        [[null, '100x² = 121'], [null, '100x²−121 = 0', 'on soustrait 121'], [null, '(10x−11)(10x+11) = 0', 'a²−b² = (a−b)(a+b)']], '$10x−11=0$ ou $10x+11=0$, donc $x=1,1$ ou $x=−1,1$.', 'Attention : $x²=121$ a deux solutions, $11$ et $−11$, car $(−11)²=121$.', 'Rappels : $a²+2ab+b²=(a+b)²$ ; $a²−2ab+b²=(a−b)²$.']);
    }
  };
  // Le reste est commun aux séries 5 à 7 : voir exercices/communs/3N2s4equations.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.equations3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
