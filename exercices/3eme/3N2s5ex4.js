/*
 * 3N2s5ex4.js — « Résolutions (niveau 2) »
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
    id: '3N2s5ex4',
    titre: 'Résolutions (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4equations'],
    get remarques() { return MEP.equations3N2.REMARQUES; },
    get messages() { return MEP.equations3N2.MESSAGES; },

    tirer: function (numero, alea) {
      const E = MEP.equations3N2, I = MEP.identites3N2, S = MEP.lignesLitterales.S, e = function (a, b) { return alea.entier(a, b); }, J = I.jusqua, avec = function (a) { return J(function () { return e(1, 9); }, function (n) { return I.pgcd(a, n) === 1; }); };
      const s = function (a, b) { return S([[a, 'x'], [b, '']]); }, note = 'Utilise un brouillon. Donne des valeurs exactes : un nombre entier, un nombre décimal ou une fraction simplifiée.';
      let q;
      if (numero === 1) { const a = e(2, 5), b = J(function () { return e(2, 9); }, function (n) { return n !== a; }); q = { e: a + 'x(' + b + '−x) = 0', facteurs: [a + 'x', b + '−x'], s: ['0', String(b)] }; }
      else if (numero === 2) { const c = alea.un([2, 4, 5]), d = avec(c), k = J(function () { return e(2, 9); }, function (n) { return n !== c; }); q = { e: k + '(' + s(c, -d) + ') = 0', facteurs: [s(c, -d)], s: [E.zero(c, -d)], etapes: ['$' + k + '$ n’est pas égal à $0$, donc c’est l’autre facteur qui est égal à $0$ :'] }; }
      else if (numero === 3) {
        const a = alea.un([2, 4, 5]), t = J(function () { return [e(2, 9), e(2, 9)]; }, function (n) { return I.pgcd(a, n[0]) === 1 && I.pgcd(a, n[1]) === 1; }), b = t[0], c = t[1], d = e(2, 6), f = e(1, 9);
        q = { e: '(' + a + '/' + b + 'x+' + c + ')(x/' + d + '−' + f + ') = 0', facteurs: [a + '/' + b + 'x+' + c, 'x/' + d + '−' + f], s: [E.quotient(-c * b, a), String(d * f)] };
      } else if (numero === 4) {
        const a = alea.un([3, 6, 7, 9]), k = e(2, 5), b = J(function () { return avec(a); }, function (n) { return n !== k; }), c = alea.un([5, 8, 10]), d = avec(c), f = S([[b, ''], [-a, 'x']]);
        q = { e: k + '(' + f + ')(' + s(c, d) + ') = 0', facteurs: [f, s(c, d)], s: [E.quotient(b, a), E.zero(c, d)], etapes: ['$' + k + '$ n’est pas égal à $0$, donc l’un des deux autres facteurs est égal à $0$.'] };
      } else { const a = alea.un([3, 6, 7, 9]), b = avec(a), f = s(a, -b); q = { e: '(' + f + ')² = 0', facteurs: [f], s: [E.zero(a, -b)], etapes: ['$(' + f + ')²=(' + f + ')(' + f + ')$ : les deux facteurs sont les mêmes.'] }; }
      return Object.assign(q, { note: note });
    },
    aide: function (zone) {
      const p = MEP.identites3N2.p;
      zone.append(p('Si un produit est nul, alors l’un au moins de ses facteurs est nul. Regarde chaque facteur : contient-il $x$ ?'), p('Un nombre comme $8$ n’est jamais égal à $0$ : dans $8(11x−4)=0$, seul le facteur $11x−4$ peut être égal à $0$.'), p('Si un facteur est $6x$, alors $6x=0$ donne $x=0$ : $0$ est une solution.'), p('Avec des fractions : $3/11x+2=0$ donne $3/11x=−2$, puis $x=−2×11/3=−22/3$.'), p('Une équation peut avoir une seule solution si le même facteur est écrit deux fois.'));
    }
  };
  // Le reste est commun aux séries 5 à 7 : voir exercices/communs/3N2s4equations.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.equations3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
