/*
 * 3N2s1ex1.js — « Réduction de produits »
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
    id: '3N2s1ex1',
    titre: 'Réduction de produits',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'non_reduite', 'piege1', 'piege2']); },

    tirer: function (numero, alea) {
      const I = MEP.identites3N2, M = MEP.lignesLitterales, e = function (a, b) { return alea.entier(a, b); }, deux = function (s1, s2) { return I.jusqua(function () { return [s1 * e(2, 9), s2 * e(2, 9)]; }, function (t) { return t[0] !== t[1]; }); };
      const x = 'xaybxaybxx'[numero - 1], x2 = x + '²', nom = 'ABCDEFGHIJ'[numero - 1], m = function (k, l) { return M.mono([k, l]); }, p = function (k, l) { return M.par([k, l]); };
      const produit = function (u, v) { return 'Tu as calculé le produit $' + u + '×' + v + '$ !'; }, somme = function (u, v) { return 'Tu as calculé la somme $' + u + '+' + v + '$ !'; };
      let t, depart, etape, res, pieges;
      if (numero === 1 || numero === 3) {
        t = deux(numero === 1 ? 1 : -1, 1); depart = m(t[0], x) + '×' + t[1]; etape = m(t[0], '') + '×' + t[1] + '×' + x; res = m(t[0] * t[1], x);
        pieges = [[m(t[0] * t[1], x2), produit(m(t[0], x), m(t[1], x))]];
      } else if (numero === 2 || numero === 4) {
        t = numero === 2 ? deux(1, 1) : deux(-1, -1); depart = m(t[0], x) + '×' + p(t[1], x); etape = m(t[0], '') + '×' + p(t[1], '') + '×' + x + '×' + x; res = m(t[0] * t[1], x2);
        pieges = [[m(t[0] + t[1], x), somme(m(t[0], x), p(t[1], x))], [m(t[0] * t[1], x), produit(m(t[0], x), p(t[1], ''))]];
      } else if (numero === 5) {
        t = -e(2, 9); depart = '−x×(' + m(t, '') + ')'; etape = '−1×(' + m(t, '') + ')×x'; res = m(-t, x); pieges = [[m(-t, x2), produit('−x', p(t, x))]];
      } else if (numero === 6 || numero === 7) {
        t = numero === 6 ? e(3, 7) : -e(3, 7); depart = '(' + m(t, x) + ')²'; etape = depart.slice(0, -1) + '×' + depart.slice(0, -1); res = m(t * t, x2);
        pieges = [[m(t, x2), 'Le nombre $' + m(t, '') + '$ se trouve à l’intérieur de la parenthèse !']].concat(numero === 7 ? [[m(-t * t, x2), 'Un carré est toujours positif !']] : []);
      } else if (numero === 8) {
        t = deux(1, 1); depart = m(t[0], x2) + '×' + t[1]; etape = t[0] + '×' + t[1] + '×' + x2; res = m(t[0] * t[1], x2); pieges = [[m(t[0] + t[1], x2), somme(m(t[0], x2), m(t[1], x2))]];
      } else {
        t = numero === 9 ? [2, e(3, 7), -e(2, 7)] : [-2].concat(I.jusqua(function () { return [e(3, 6), e(2, 7)]; }, function (v) { return v[0] !== v[1]; }));
        depart = m(t[0], '') + '×' + m(t[1], x) + '×' + p(t[2], ''); etape = m(t[0], '') + '×' + t[1] + '×' + p(t[2], '') + '×x'; res = m(t[0] * t[1] * t[2], x); pieges = [[m(-t[0] * t[1] * t[2], x), 'Attention au signe !']];
      }
      const textes = {};
      pieges.forEach(function (v, i) { textes['piege' + (i + 1)] = v[1].replace(/\$/g, ''); });
      return { nom: nom, lettres: [x], phrase: 'Propose une expression simplifiée de $' + nom + '$.', lignes: [[nom, depart], ['', '{r}']], champs: { r: 'Expression simplifiée' },
        controles: [{ n: 'r', genre: 'reduite', attendue: res, pieges: pieges.map(function (v, i) { return ['piege' + (i + 1), v[0]]; }) }], solution: { r: res }, textes: textes, essais: [[{ r: depart }, 'non_reduite']],
        dire: numero === 6 || numero === 7 ? 'Le carré porte sur toute la parenthèse :' : 'On multiplie les nombres entre eux, puis les lettres entre elles :', correction: [[nom, depart], ['', etape], ['', res]] };
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Dans un produit, on peut changer l’ordre des facteurs : on regroupe les nombres d’un côté et les lettres de l’autre.', [['M', '12n×(−3)'], ['', '12×(−3)×n'], ['', '−36n']],
        'Un nombre multiplié par lui-même s’écrit avec un carré : $n×n=n²$.', [['N', '10n×11n'], ['', '10×11×n×n'], ['', '110n²']], 'Le carré d’une parenthèse porte sur tout ce qu’elle contient.', [['P', '(−10n)²'], ['', '(−10n)×(−10n)'], ['', '100n²']],
        'N’oublie pas la règle des signes : le produit de deux nombres de même signe est positif, le produit de deux nombres de signes contraires est négatif.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
