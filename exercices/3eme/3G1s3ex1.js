/*
 * 3G1s3ex1.js — « Conjecture (Tracenpoche) »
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
    id: '3G1s3ex1',
    titre: 'Conjecture (Tracenpoche)',
    questions: 5,
    modules: ['figure-dynamique', 'choix', 'nombres'],
    remarques: {
      vide: 'Déplace d’abord le point pour que les rapports soient égaux, puis réponds à la question.', choix: 'Les rapports sont égaux. Il reste à répondre à la question !',
      rapports: function (q) { return 'Les deux rapports ne sont pas encore égaux : déplace le point ' + exo.mobile(q) + '.'; }
    },
    messages: { faux: function (q) { return q.type === 3 || q.type === 4 ? 'Faux ! Regarde bien les droites (MN) et (BC) : elles se coupent.' : 'Faux ! Regarde bien les droites (MN) et (BC).'; } },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    // k : rapport à obtenir ; types 1 et 4, point mobile sur le segment ; 2, 3 et 5, au-delà de A. Types 3 et 4 : un point de chaque côté de A.
    tirer: function (numero, alea, partie) {
      const k = alea.entier(30, 70);
      let depart; do depart = alea.entier(12, 80); while (Math.abs(depart - k) < 15);
      return { type: partie.serie[numero - 1], k: k, depart: depart, a: [alea.entier(340, 385), alea.entier(185, 205)], b: [alea.entier(110, 170), alea.entier(345, 380)], c: [alea.entier(560, 620), alea.entier(325, 375)] };
    },
    mobile: function (q) { return q.type === 2 || q.type === 4 ? 'M' : 'N'; },
    dehors: function (q) { return { M: q.type === 2 || q.type === 5, N: q.type === 2 || q.type === 3 || q.type === 5 }[exo.mobile(q)]; },
    fig: function (q) {
      const m = exo.mobile(q), autre = m === 'M' ? 'N' : 'M', fixeDehors = q.type === 2 || q.type === 4 || q.type === 5, fin = { M: q.b, N: q.c }, sens = function (x) { return x ? -1 : 1; };
      const sur = function (p, t) { return [q.a[0] + t * (p[0] - q.a[0]), q.a[1] + t * (p[1] - q.a[1])]; }, cache = { cache: true, inerte: true };
      const o = { A: ['point'].concat(q.a), B: ['point'].concat(q.b), C: ['point'].concat(q.c), U: ['point'].concat(sur(q.b, -.82), cache), V: ['point'].concat(sur(q.c, -.82), cache) };
      o.d1 = ['droite', 'A', 'B']; o.d2 = ['droite', 'A', 'C']; o.d3 = ['droite', 'B', 'C', { style: 'epais' }];
      o.g = ['segment', 'A', exo.dehors(q) ? (m === 'M' ? 'U' : 'V') : (m === 'M' ? 'B' : 'C'), cache];
      o[autre] = ['point'].concat(sur(fin[autre], sens(fixeDehors) * q.k / 100));
      o[m] = ['sur', 'g', exo.dehors(q) ? q.depart / 82 : q.depart / 100];
      o.d4 = ['droite', 'M', 'N', { style: 'epais' }];
      const r = function (p, b) { return { nom: 'A' + p + ' ÷ A' + b, valeur: function (g) { return g.distance('A', p) / g.distance('A', b); } }; };
      return { objets: o, mobiles: [m], pas: 1, aimants: [sur(fin[m], sens(exo.dehors(q)) * q.k / 100)], mesures: [r('M', 'B'), r('N', 'C')], titre: 'Droites (AB) et (AC) sécantes en A, M sur (AB) et N sur (AC)', conseil: 'Déplace le point ' + m + ' pour que les deux rapports soient égaux.' };
    },
    solution: function (q) { return { figure: MEP.ecrireFigure(exo.fig(q), exo.mobile(q) === 'M' ? { M: exo.place(q) } : { N: exo.place(q) }), c: q.type === 3 || q.type === 4 ? 'non' : 'oui' }; },
    place: function (q) { return exo.dehors(q) ? q.k / 82 : q.k / 100; },
    verifier: function (q, r) {
      if (!r.figure) return 'vide';
      const g = MEP.figureDe(exo.fig(q), r.figure);
      if (!g.mesure('AM ÷ AB').egale(g.mesure('AN ÷ AC'))) return 'rapports';
      return !r.c ? 'choix' : r.c === exo.solution(q).c ? 'juste' : 'faux';
    },
    fautes: function () { return ['c']; },
    saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, exo.fig(q)), { type: 'choix', groupes: { c: { choix: [['oui', 'Oui'], ['non', 'Non']], etiquette: 'Les droites semblent-elles parallèles ?' } }, colonnes: 2 }]; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    consigne: function (q, champ) {
      const h = MEP.html, F = MEP.fraction, lieu = ['', 'sur [AC]', 'sur [BA), à l’extérieur du segment [AB],', 'sur [CA), à l’extérieur du segment [AC],', 'sur [AB]', 'sur [CA), à l’extérieur du segment [AC],'][q.type];
      return [h('p', {}, ['Déplace le point ' + exo.mobile(q) + ' ' + lieu + ' pour que les rapports ', F('AM', 'AB'), ' et ', F('AN', 'AC'), ' soient égaux.']), h('p', {}, 'Dans ce cas, les droites (MN) et (BC) semblent-elles parallèles ?'), champ('c')];
    },
    explication: function (q) {
      const F = MEP.fraction, p = q.type === 1 ? 'A, M, B et A, N, C' : 'M, A, B et N, A, C';
      if (q.type === 3 || q.type === 4) return [MEP.html('p', {}, [(q.type === 3 ? 'M est entre A et B, mais A est entre N et C' : 'N est de l’autre côté de A par rapport à C, mais M est entre A et B') + ' : les points A, M, B et A, N, C ne sont pas alignés dans le même ordre. Pourtant, les rapports ', F('AM', 'AB'), ' et ', F('AN', 'AC'), ' sont égaux. Dans ce cas, les droites (MN) et (BC) ne semblent pas parallèles.'])];
      return [MEP.html('p', {}, ['Les points ' + p + ' sont alignés dans le même ordre et les rapports ', F('AM', 'AB'), ' et ', F('AN', 'AC'), ' sont égaux. Dans ce cas, les droites (MN) et (BC) semblent parallèles.'])];
    },
    aide: function (zone) {
      const h = MEP.html, F = MEP.fraction;
      zone.append(h('p', {}, ['Les valeurs de ', F('AM', 'AB'), ' et de ', F('AN', 'AC'), ' sont affichées à côté de la figure et changent quand tu déplaces le point. Le rapport augmente quand le point s’éloigne de A.']),
        h('p', {}, 'Quand les deux valeurs sont égales, compare les directions des droites (MN) et (BC) : imagine-les prolongées. Se couperaient-elles ?'),
        h('p', {}, 'Regarde aussi l’ordre des points sur chaque droite : est-ce le même des deux côtés ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
