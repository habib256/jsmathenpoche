/*
 * 4G6s2ex4.js — « Cercles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = { mediatrices: 'médiatrices', hauteurs: 'hauteurs', bissectrices: 'bissectrices', medianes: 'médianes', concourantes: 'concourantes', centre: 'centre', rayon: 'rayon', milieu: 'milieu', sommets: 'sommets', sommet: 'sommet', cotes: 'côtés', cote: 'côté', equidistant: 'équidistant', cercles: 'cercles', circonscrit: 'circonscrit', inscrit: 'inscrit' };
  const L1 = ['mediatrices', 'hauteurs', 'bissectrices', 'medianes', 'concourantes', 'centre', 'rayon', 'milieu'], L2 = ['mediatrices', 'hauteurs', 'bissectrices', 'medianes', 'sommets', 'cotes', 'equidistant', 'cercles'],
    L3 = ['circonscrit', 'inscrit'], L4 = ['centre', 'rayon', 'circonscrit', 'inscrit', 'cote', 'sommet'], L5 = ['mediatrices', 'hauteurs', 'bissectrices', 'medianes', 'rayon', 'centre', 'sommet', 'cote'];
  // [phrase, étiquettes, cercle, réponses]
  const PHRASES = [
    ['Les trois {a} d’un triangle sont {b} en un point qui est le {c} du cercle circonscrit à ce triangle.', L1, 'circonscrit', { a: 'mediatrices', b: 'concourantes', c: 'centre' }],
    ['Les trois {a} d’un triangle sont {b} en un point qui est le {c} du cercle inscrit dans ce triangle.', L1, 'inscrit', { a: 'bissectrices', b: 'concourantes', c: 'centre' }],
    ['Le point de concours des trois médiatrices d’un triangle est le point {a} des trois {b} de ce triangle.', L2, 'circonscrit', { a: 'equidistant', b: 'sommets' }],
    ['Le point de concours des trois bissectrices d’un triangle est le point {a} des trois {b} de ce triangle.', L2, 'inscrit', { a: 'equidistant', b: 'cotes' }],
    ['Le cercle {a} à un triangle est le cercle qui passe par les trois sommets de ce triangle.', L3, 'circonscrit', { a: 'circonscrit' }],
    ['Le cercle {a} dans un triangle est le cercle tangent aux trois côtés de ce triangle.', L3, 'inscrit', { a: 'inscrit' }],
    ['Pour placer le {a} du cercle {b} à un triangle, il suffit de construire le point d’intersection de deux médiatrices de ce triangle.', L4, 'circonscrit', { a: 'centre', b: 'circonscrit' }],
    ['Pour placer le {a} du cercle {b} dans un triangle, il suffit de construire le point d’intersection de deux bissectrices de ce triangle.', L4, 'inscrit', { a: 'centre', b: 'inscrit' }],
    ['Le {a} du cercle circonscrit à un triangle est la distance entre le point de concours de deux {b} et un {c}.', L5, 'circonscrit', { a: 'rayon', b: 'mediatrices', c: 'sommet' }],
    ['Le {a} du cercle inscrit dans un triangle est la distance entre le point de concours de deux {b} et un {c}.', L5, 'inscrit', { a: 'rayon', b: 'bissectrices', c: 'cote' }]
  ];
  const cercle = function (zone, sorte) {
    const F = MEP.fig4G6, T = { E: [0, 0], F: [260, 0], G: [95, -165] }, P = Object.assign({}, T), c = F.centre(sorte === 'inscrit' ? 'inscrit' : 'circonscrit', T.E, T.F, T.G), p = sorte === 'inscrit' ? F.pied(c, T.E, T.F) : T.E, r = F.dist(c, p);
    P.o = c; P.x = p; P.g = [c[0] - r, c[1]]; P.d = [c[0] + r, c[1]]; P.h = [c[0], c[1] - r]; P.b = [c[0], c[1] + r];
    const svg = F.figure(zone, { points: P, polygones: ['EFG'], segments: ['ox'], arcs: [['o', 'g'], ['o', 'd']], L: 300, H: 250, marge: 30, classe: 'schema', titre: 'Triangle EFG et son cercle ' + sorte }), o = F.poser(P, 300, 250, 30).o;
    MEP.svg('circle', { cx: o[0], cy: o[1], r: 4, fill: '#a81414' }, svg);
  };
  const exo = {
    id: '4G6s2ex4',
    titre: 'Cercles',
    modules: ['etiquettes', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: 'Tu dois placer les étiquettes !', incomplet: function (q) { return q ? 'Tu dois placer ' + Object.keys(q.bon).length + ' étiquettes !' : 'Tu dois placer toutes les étiquettes !'; } },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { const n = partie.serie[numero - 1]; return { n: n, bon: PHRASES[n][3], ordre: alea.melange(PHRASES[n][1]) }; },
    verifier: function (q, r) {
      const c = Object.keys(q.bon), n = c.filter(function (k) { return r[k]; }).length;
      return !n ? 'vide' : n < c.length ? 'incomplet' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return Object.keys(q.bon).filter(function (k) { return r[k] !== q.bon[k]; }); },
    solution: function (q) { return Object.assign({}, q.bon); },
    exemples: function (q) {
      const c = Object.keys(q.bon), libre = PHRASES[q.n][1].filter(function (e) { return c.every(function (k) { return q.bon[k] !== e; }); })[0], r = Object.assign({}, q.bon), v = Object.assign({}, q.bon), l = [];
      r.a = libre; l.push([r, 'faux']);
      if (c.length > 1) { v.b = ''; l.push([v, 'incomplet']); }
      return l;
    },
    explication: function (q) {
      const z = MEP.html('div', { style: 'max-width:300px' });
      cercle(z, PHRASES[q.n][2]);
      return [MEP.html('p', {}, PHRASES[q.n][2] === 'inscrit' ? 'Cercle inscrit : son centre est sur les bissectrices, et il touche les trois côtés.' : 'Cercle circonscrit : son centre est sur les médiatrices, et il passe par les trois sommets.'), z];
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Complète la phrase :'), MEP.html('p', { style: 'line-height:2.6' }, PHRASES[q.n][0].split(/\{([abc])\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))]; },
    saisie: function (q) { const c = {}; Object.keys(q.bon).forEach(function (k, i) { c[k] = { etiquette: 'Place ' + (i + 1), classe: 'petite' }; }); return { type: 'etiquettes', cibles: c, etiquettes: q.ordre.map(function (e) { return [e, D[e]]; }) }; },
    aide: function (zone) {
      const F = MEP.fig4G6, h = MEP.html, a = h('div', { style: 'max-width:300px' }), b = h('div', { style: 'max-width:300px' });
      zone.append(F.p('« Circonscrit » veut dire « tracé autour » : le cercle entoure le triangle. « Inscrit » veut dire « tracé dedans ».'));
      cercle(a, 'circonscrit'); cercle(b, 'inscrit');
      zone.append(h('div', { style: 'display:flex;flex-wrap:wrap' }, [a, b]));
      zone.append(F.p('Un point de la médiatrice d’un segment est à la même distance des deux extrémités. Un point de la bissectrice d’un angle est à la même distance des deux côtés de l’angle. Des droites qui passent toutes par un même point sont des droites concourantes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
