/*
 * 3N2s1ex3.js — « Distributivité »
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
    id: '3N2s1ex3',
    titre: 'Distributivité',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'non_reduite', 'non_developpee', 'simplifier', 'piege1', 'piege2']); },

    tirer: function (numero, alea) {
      const I = MEP.identites3N2, M = MEP.lignesLitterales, S = M.S, P = M.P, m = M.mono, e = function (a, b) { return alea.entier(a, b); }, J = I.jusqua;
      const x = 'xaxbxxxbxa'[numero - 1], x2 = x + '²', nom = 'ABCDEFGHIJ'[numero - 1], signe = 'Attention au signe !';
      let U, V, exemple = '', inverse = false, pieges = [], w;
      if (numero === 1) {
        const c = J(function () { return [e(2, 5), e(2, 9), e(2, 9)]; }, function (t) { return t[0] !== t[1] && t[1] !== t[2]; });
        w = J(function () { return [e(2, 6), e(2, 9), e(2, 6)]; }, function (t) { return t[0] !== c[0] && t[1] !== c[1] && t[2] !== c[2] && t[1] !== t[2]; });
        U = [[w[0], '']]; V = [[w[1], x], [-w[2], '']]; exemple = c[0] + '(' + c[1] + 'x+' + c[2] + ')=' + c[0] * c[1] + 'x+' + c[0] * c[2];
        pieges = [[S([[w[0] * w[1], x], [-w[2], '']]), 'Tu n’as pas effectué le produit ' + w[0] + '×' + w[2] + ' !'], [S([[w[0] * w[1], x], [w[0] * w[2], '']]), signe]];
      } else if (numero === 2) {
        w = J(function () { return [e(2, 5), e(2, 9), e(1, 4)]; }, function (t) { return t[1] !== t[2]; }); U = [[w[0], '']]; V = [[w[1], ''], [w[2], x]];
        pieges = [[S([[w[0] * w[1], ''], [w[2], x]]), 'Tu n’as pas effectué le produit ' + w[0] + '×' + m(V[1]) + ' !']];
      } else if (numero === 3) {
        w = J(function () { return [e(2, 6), e(1, 4), e(2, 9)]; }, function (t) { return t[1] !== t[2]; }); U = [[w[0], x]]; V = [[w[1], x], [-w[2], '']];
        pieges = [[S([[w[0] * w[1], x2], [-w[2], '']]), 'Tu n’as pas effectué le produit ' + m(U[0]) + '×(−' + w[2] + ') !'], [S([[w[0] * w[1], x2], [w[0] * w[2], x]]), signe]];
      } else if (numero === 4) {
        w = J(function () { return [-e(2, 6), e(2, 5), e(1, 5)]; }, function (t) { return t[1] !== t[2]; }); U = [[w[0], x]]; V = [[w[1], ''], [-w[2], x]];
        pieges = [[S([[w[0] * w[1], x], [w[0] * w[2], x2]]), signe]];
      } else if (numero === 5) {
        w = [e(2, 6), -e(2, 5), e(1, 5)]; U = [[w[0], x]]; V = [[w[1], ''], [w[2], x]]; inverse = true;
        pieges = [[S([[w[1], ''], [w[0] * w[2], x2]]), 'Tu n’as pas effectué le produit ' + m(U[0]) + '×(' + m(V[0]) + ') !']];
      } else {
        const petit = function (min, max, lim) { return J(function () { return [e(min, max), e(min, max)]; }, function (t) { return t[0] * t[1] < lim && (numero !== 9 || t[0] !== t[1]); }); };
        if (numero === 6) {
          const c = J(function () { return [e(2, 5), e(2, 9), e(2, 9)]; }, function (t) { return t[1] !== t[2] && t[2] - t[0] * t[1] !== 0; });
          U = [[e(2, 6), x], [-e(2, 6), '']]; V = [[1, x], [e(2, 6), '']];
          const E = [[1, 'x'], [c[0], '']], F = [[c[1], 'x'], [-c[2], '']]; exemple = P(E) + P(F) + '=' + S(M.dev(E, F)) + '=' + M.reduit(S(M.dev(E, F)));
        } else if (numero === 7) { w = petit(2, 9, 40); U = [[1, x], [-w[0], '']]; V = [[e(2, 5), x], [-w[1], '']]; }
        else if (numero === 8) { w = petit(2, 9, 40); U = [[1, x], [-w[0], '']]; V = [[e(2, 6), ''], [w[1], x]]; }
        else if (numero === 9) { w = petit(2, 7, 20); U = [[1, ''], [-w[0], x]]; V = [[1, ''], [-w[1], x]]; }
        else { w = petit(2, 9, 40); U = [[1, x], [-w[0], '']]; V = [[-e(2, 6), ''], [w[1], x]]; }
        if (numero === 7 || numero > 8) {
          const d = M.dev(U, V), k = numero === 10 ? 2 : 3, g = V[k - 2]; // le produit de deux termes négatifs
          pieges = [[S(d.map(function (t, i) { return i === k ? [-t[0], t[1]] : t; })), 'Attention au signe du produit ' + m(U[1]) + '×(' + m(g) + ') !']];
        }
      }
      const double = numero > 5, d = M.dev(U, V), res = S(d), depart = double ? P(U) + P(V) : inverse ? P(V) + '×' + m(U[0]) : m(U[0]) + P(V), etape = double ? '' : M.chaine(V.map(function (v) { return [1, U[0], v]; }));
      const reduit = M.reduit(res), textes = {};
      pieges = pieges.filter(function (v) { return !MEP.polynome(v[0]).egale(res); });
      pieges.forEach(function (v, i) { textes['piege' + (i + 1)] = v[1]; });
      return { nom: nom, lettres: [x], phrase: 'Développe $' + nom + '$ en effectuant mentalement les produits.' + (double ? ' La réduction finale n’est pas exigée.' : ''), note: I.quelconque([x]) + (exemple ? ' Voici un exemple : $' + exemple + '$.' : ''),
        lignes: [[nom, depart], ['', '{r}']], champs: { r: 'Expression développée' }, controles: [Object.assign({ n: 'r', genre: double ? 'dev' : 'reduite', attendue: res, pieges: pieges.map(function (v, i) { return ['piege' + (i + 1), v[0]]; }) }, double ? { sansFois: true } : {})],
        solution: { r: res }, textes: textes, justes: double ? [{ r: reduit }] : [], essais: double ? [] : [[{ r: depart }, 'non_developpee'], [{ r: etape }, 'non_reduite']], correction: [[nom, depart]].concat(etape ? [['', etape]] : [], [['', res]], double ? [['', reduit, 'forme réduite']] : []),
        dire: double ? 'On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec son signe :' : 'On multiplie $' + m(U[0]) + '$ par chaque terme de la parenthèse :' };
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Pour tous nombres $k$, $a$, $b$, $c$ et $d$ :', [[null, 'k(a+b) = ka+kb'], [null, '(a+b)(c+d) = ac+ad+bc+bd']], 'Chaque terme se multiplie avec le signe qui est devant lui. Exemples :', [['M', '−10n(7−n)'], ['', '−10n×7−10n×(−n)'], ['', '−70n+10n²']],
        [['N', '(8n−1)(n−11)'], ['', '8n²−88n−n+11'], ['', '8n²−89n+11']], 'Dans cet exemple, $(−1)×(−11)=+11$ : le produit de deux nombres négatifs est positif.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
