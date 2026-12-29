/*
 * 5G2s3ex3.js — « Triangles constructibles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const cm = function (n, d) { return MEP.decimal(n, d).texte(); };
  // Longueurs rangées : la plus grande, comparée à la somme des deux autres. L'égalité (triangle plat) n'est jamais tirée.
  const comparer = function (l) { const t = l.slice().sort(function (a, b) { return b - a; }); return { max: t[0], a: t[1], b: t[2], existe: t[0] < t[1] + t[2] }; };
  const tirerTrois = function (alea, max, existe) {
    for (;;) { const l = [alea.entier(1, max), alea.entier(1, max), alea.entier(1, max)], c = comparer(l); if (c.max !== c.a + c.b && c.existe === existe) return l; }
  };
  const dire = function (l, d) { const c = comparer(l); return cm(c.a, d) + ' + ' + cm(c.b, d) + ' = ' + cm(c.a + c.b, d) + ' et ' + cm(c.max, d) + (c.existe ? ' < ' : ' > ') + cm(c.a + c.b, d); };

  const exo = {
    id: '5G2s3ex3',
    titre: 'Triangles constructibles',
    modules: ['nombres', 'choix'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero > 5) return { l: tirerTrois(alea, 100, alea.un([true, false])) };
      const bonne = alea.entier(0, 2);
      return { triples: [0, 1, 2].map(function (i) { return tirerTrois(alea, 99, i === bonne); }), bonne: bonne };
    },
    saisie: function (q) {
      return { type: 'choix', choix: q.l ? [['oui', 'Oui'], ['non', 'Non']] : q.triples.map(function (l, i) { return [String(i), l.map(function (v) { return cm(v, 1) + String.fromCharCode(160) + 'cm'; }).join(' ; ')]; }) };
    },
    solution: function (q) { return q.l ? comparer(q.l).existe ? 'oui' : 'non' : String(q.bonne); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    explication: function (q) {
      const h = MEP.html;
      if (q.l) return 'On compare le plus grand côté à la somme des deux autres : ' + dire(q.l, 0) + '. Le triangle ' + (comparer(q.l).existe ? 'est constructible.' : 'n’est pas constructible.');
      return ['On compare le plus grand côté à la somme des deux autres.'].concat(q.triples.map(function (l, i) { return h('p', {}, dire(l, 1) + ' : ' + (i === q.bonne ? 'constructible.' : 'impossible.')); }));
    },
    consigne: function (q) {
      return q.l ? 'Peut-on construire un triangle dont les côtés mesurent ' + q.l.slice(0, 2).map(function (v) { return cm(v, 0) + String.fromCharCode(160) + 'cm'; }).join(', ') + ' et ' + cm(q.l[2], 0) + String.fromCharCode(160) + 'cm ?' : 'Avec quelles longueurs peut-on construire un triangle ?';
    },
    aide: function (zone) {
      ['Repère le plus grand côté, puis calcule la somme des deux autres.', 'Si le plus grand côté est plus petit que cette somme, le triangle est constructible. S’il est plus grand, les deux autres côtés sont trop courts pour se rejoindre.',
        'Exemple : 4 cm, 7 cm et 9 cm. Le plus grand est 9 ; 4 + 7 = 11 et 9 < 11 : le triangle est constructible.', 'Autre exemple : 3 cm, 4 cm et 9 cm. 3 + 4 = 7 et 9 > 7 : ce triangle est impossible.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
