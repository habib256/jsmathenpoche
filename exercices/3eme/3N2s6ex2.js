/*
 * 3N2s6ex2.js — « Développer, factoriser, calculer »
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
    id: '3N2s6ex2',
    titre: 'Développer, factoriser, calculer',
    questions: 10,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'champs', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser', 'exercices/communs/3N2s4equations', 'exercices/communs/3N2s4etapes'],
    get remarques() { return MEP.etapes3N2.textes('remarques', ['lignes', 'calculer']); },
    get messages() { return MEP.etapes3N2.textes('messages', ['lignes', 'calculer'], ['carres']); },

    // Deux expressions : questions 1 à 5, puis 6 à 10.
    preparer: function (alea) {
      const F = MEP.factoriser3N2, H = MEP.etapes3N2, X = H.expression, J = MEP.identites3N2.jusqua, g = MEP.identites3N2.pgcd, e = function (a, b) { return alea.entier(a, b); };
      const n = function (k) { return String(k).replace('-', '−'); }, q = function (a, b) { return a % b ? n(a) + '/' + b : n(a / b); }, genre = alea.un(['A', 'B', 'D']);
      let x, v; // v : [valeur de x, forme commode, lignes en plus]
      if (genre === 'A') {
        const t = J(function () { return [e(2, 8)].concat(F.paire(alea, 2, 7, 2, 7)); }, function (c) { return c[0] > c[2] && g(1 + c[1], c[0] - c[2]) === 1; }), a = t[0], b = t[1], c = t[2];
        x = X('A', 'somme', { U: [1, a], V: [b, -c], s: 1 }); v = [[n(-a), 'fac'], [q(c - a, 1 + b), 'fac']];
      } else if (genre === 'B') {
        const a = F.paire(alea, 2, 6, 1, 6), b = F.paire(alea, 2, 6, 2, 7, function (c) { return c[0] !== a[0]; });
        x = X('A', 'somme', { U: a, V: [b[0], -b[1]], s: -1 }); v = [['−1', 'dev'], [q(-a[1], a[0]), 'fac']];
      } else {
        const t = J(function () { return [e(2, 8)].concat(F.paire(alea, 2, 5, 2, 7)); }, function (c) { return c[0] !== c[2] && g(1 + c[1], c[0] + c[2]) === 1; }), a = t[0], b = t[1], c = t[2];
        x = X('A', 'somme', { U: [1, -a], V: [b, -c], s: 1, envers: true }); v = [[n(a), 'fac'], [q(a + c, 1 + b), 'fac']];
      }
      const envers = alea.un([true, false]), t = J(function () { return F.paire(alea, 2, 5, 1, 6).concat(e(3, 9)); }, function (c) { return c[2] > c[1] && (c[1] + c[2]) % c[0] === 0; }), a = t[0], b = t[1], c = t[2];
      const y = X('B', 'carres', { U: [a, -b], c: c, envers: envers });
      return [{ x: x, v: [['0', 'dev']].concat(v) }, { x: y, v: [['0', 'dev'], [q(b + c, a), 'fac'], [q(b, a), 'depart', [envers ? c * c + '−0²' : '0²−' + c * c]]] }];
    },
    tirer: function (numero, alea, partie) {
      const H = MEP.etapes3N2, s = partie.serie[numero > 5 ? 1 : 0], rang = (numero - 1) % 5, v = s.v[rang - 2];
      if (rang === 0) return H.developper(s.x, 'Aux questions suivantes, tu factoriseras $' + s.x.nom + '$, puis tu calculeras sa valeur pour $x=0$, pour $x=' + s.v[1][0] + '$ et pour $x=' + s.v[2][0] + '$.');
      return rang === 1 ? H.factoriser(s.x) : H.calculer(s.x, v[0], v[1], v[2]);
    },
    aide: function (zone) {
      const I = MEP.identites3N2;
      I.aide(zone, ['Pour développer ou factoriser, pense aux identités remarquables et au facteur commun :', [['G', '(6y−1)²+(6y−1)(y+8)'], ['', '(6y−1)[(6y−1)+(y+8)]', '(6y−1) est le facteur commun'], ['', '(6y−1)(7y+7)', 'on réduit']],
        'Pour calculer la valeur d’une expression, on remplace la lettre par le nombre, avec des parenthèses s’il est négatif ou si c’est une fraction. On choisit la forme la plus commode :',
        '– la forme développée pour $y=0$ : il ne reste que le nombre seul ;', '– la forme factorisée si un des facteurs devient égal à $0$. Ici, pour $y=1/6$, on a $6y−1=0$, donc $G=0$.']);
    }
  };
  // Le reste est commun à la série 6 : voir exercices/communs/3N2s4etapes.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.etapes3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
