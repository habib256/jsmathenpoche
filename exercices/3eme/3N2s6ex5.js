/*
 * 3N2s6ex5.js — « Équations de degré 2 (niveau 1) »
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
    id: '3N2s6ex5',
    titre: 'Équations de degré 2 (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations'],
    get remarques() { return MEP.equations3N2.REMARQUES; },
    get messages() { return MEP.equations3N2.MESSAGES; },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, E = MEP.equations3N2, M = MEP.lignesLitterales, s = F.s, p = F.p, n = function (k) { return String(k).replace('-', '−'); };
      const r = { note: 'Indication : pense à factoriser le membre de gauche. Donne des valeurs exactes : un nombre entier, un nombre décimal ou une fraction simplifiée.' }, dire = 'On factorise le membre de gauche :';
      const q = function (gauche, lignes, facteurs, sol) { return Object.assign(r, { e: gauche + ' = 0', etapes: [dire].concat(lignes.map(function (l) { return '$' + l + '=0$'; })), facteurs: facteurs, s: sol }); };
      if (numero === 1) { const a = alea.entier(2, 9); return q('x²−' + a * a, ['x²−' + a + '²', p(1, -a) + p(1, a)], [s(1, -a), s(1, a)], [n(a), n(-a)]); }
      if (numero === 2) { const t = F.paire(alea, 2, 9, 2, 9), a = t[0], b = t[1]; return q(a * a + 'x²−' + b * b, ['(' + a + 'x)²−' + b + '²', p(a, -b) + p(a, b)], [s(a, -b), s(a, b)], [E.quotient(b, a), E.quotient(-b, a)]); }
      if (numero === 3) { const a = alea.entier(2, 9); return q(M.S([[1, 'x²'], [-2 * a, 'x'], [a * a, '']]), ['x²−2×x×' + a + '+' + a + '²', p(1, -a) + '²'], [s(1, -a)], [n(a)]); }
      if (numero === 4) { const t = F.paire(alea, 2, 9, 2, 9), a = t[0], c = t[1], b = F.autre(alea, 2, 9, [a]); return q(a + 'x' + p(1, b) + '−' + c + p(1, b), [p(1, b) + p(a, -c)], [s(1, b), s(a, -c)], [n(-b), E.quotient(c, a)]); }
      const t = F.paire(alea, 2, 5, 2, 9, function (c) { return c[1] < 9; }), a = t[0], b = t[1], c = alea.entier(b + 1, 9);
      return q(p(a, -b) + '²−' + c * c, [p(a, -b) + '²−' + c + '²', '[' + p(a, -b) + '−' + c + '][' + p(a, -b) + '+' + c + ']', p(a, -b - c) + p(a, c - b)], [s(a, -b - c), s(a, c - b)], [E.quotient(b + c, a), E.quotient(b - c, a)]);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On factorise le membre de gauche avec une identité remarquable ou un facteur commun, pour obtenir une équation du type $A×B=0$.', 'Rappels : $a²−b²=(a−b)(a+b)$ ; $a²−2ab+b²=(a−b)²$ ; $ka−kb=k(a−b)$.',
        [[null, '100x²−121 = 0'], [null, '(10x)²−11² = 0'], [null, '(10x−11)(10x+11) = 0']], 'Si un produit est nul, alors l’un au moins de ses facteurs est nul : $10x−11=0$ ou $10x+11=0$, donc $x=1,1$ ou $x=−1,1$.', 'Si les deux facteurs sont les mêmes, l’équation a une seule solution.']);
    }
  };
  // Le reste est commun aux séries 5 à 7 : voir exercices/communs/3N2s4equations.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.equations3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
