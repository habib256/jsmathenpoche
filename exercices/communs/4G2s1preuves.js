/*
 * exercices/communs/4G2s1preuves.js — figures et textes des démonstrations du chapitre 4G2 (milieux, parallèles)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const D = MEP.preuves4G2 = MEP.preuves4G2 || {};
  D.modules = ['demonstration', 'etiquettes', 'nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'];

  // Texte sur une ou plusieurs lignes (retour à la ligne : \n) ; ^a^ : angle avec son chapeau.
  D.ecrire = function (texte) {
    const lignes = texte.replace(/parallélogramme/g, 'parallélo' + String.fromCharCode(173) + 'gramme').split('\n').map(function (l) {
      return MEP.html('span', { style: 'display:block' }, l.split(/(\^[^^]+\^(?: = \d+°)?)/).filter(Boolean).map(function (m) { const k = m.split('^'); return k.length === 3 ? MEP.html('span', { style: 'white-space:nowrap' }, [MEP.chapeau(k[1]), k[2]]) : m; }));
    });
    return MEP.html('span', { style: 'display:block' }, lignes);
  };
  D.p = function (t) { return MEP.html('p', {}, t); };

  // Milieu du plus grand secteur libre autour de p ; caps : directions occupées, en degrés.
  D.libre = function (caps) {
    const l = caps.map(function (c) { return (c % 360 + 360) % 360; }).sort(function (a, b) { return a - b; });
    let mieux = 0, large = -1;
    l.forEach(function (c, i) { const e = i + 1 < l.length ? l[i + 1] - c : l[0] + 360 - c; if (e > large) { large = e; mieux = c + e / 2; } });
    return mieux;
  };
  // o : points, segments ['AB'], droites ['AB'] (prolongées), cercle { c: [x, y], r }, croix 'O', noms [[x, y, texte]], marques, droits, textes, titre.
  D.figure = function (zone, o) {
    const G = MEP.g3, P = o.points, bornes = Object.keys(P).map(function (n) { return P[n]; }), S = o.segments || [], L = o.droites || [], lettres = {};
    const allonge = L.map(function (n) { const a = P[n[0]], b = P[n[1]], d = G.distance(a, b), k = (o.depasse || 40) / d; return [[a[0] - k * (b[0] - a[0]), a[1] - k * (b[1] - a[1])], [b[0] + k * (b[0] - a[0]), b[1] + k * (b[1] - a[1])]]; });
    allonge.forEach(function (d) { bornes.push(d[0], d[1]); });
    if (o.cercle) bornes.push([o.cercle.c[0] - o.cercle.r, o.cercle.c[1] - o.cercle.r], [o.cercle.c[0] + o.cercle.r, o.cercle.c[1] + o.cercle.r]);
    (o.noms || []).forEach(function (n) { bornes.push(n); });
    const xs = bornes.map(function (p) { return p[0]; }), ys = bornes.map(function (p) { return p[1]; });
    const x0 = Math.min.apply(null, xs) - 34, y0 = Math.min.apply(null, ys) - 32, l = Math.max.apply(null, xs) + 34 - x0, h = Math.max.apply(null, ys) + 32 - y0, large = Math.max(l, o.large || 400);
    const svg = G.feuille(zone, [Math.round(x0 - (large - l) / 2), Math.round(y0), Math.round(large), Math.round(h)], o.titre || 'Figure de l’énoncé', o.classe);
    if (o.cercle) MEP.svg('circle', { 'class': 'trait', cx: o.cercle.c[0], cy: o.cercle.c[1], r: o.cercle.r, fill: 'none' }, svg);
    allonge.forEach(function (d) { MEP.svg('path', { 'class': 'trait', d: 'M' + d[0].map(Math.round).join(' ') + 'L' + d[1].map(Math.round).join(' ') }, svg); });
    Object.keys(P).forEach(function (n) {
      const caps = [], p = P[n];
      S.concat(L).forEach(function (s) {
        const a = P[s[0]], b = P[s[1]], long = G.distance(a, b), e = Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / long;
        if (e > 2.5) return;
        const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / long, infini = L.indexOf(s) >= 0;
        if (infini || t > 3) caps.push(MEP.direction(b, a));
        if (infini || t < long - 3) caps.push(MEP.direction(a, b));
      });
      if (o.cercle && Math.abs(G.distance(p, o.cercle.c) - o.cercle.r) < 3) { const c = MEP.direction(o.cercle.c, p); caps.push(c + 80, c - 80); }
      const v = MEP.polaire(0, 0, 21, D.libre(caps.length ? caps : [90]));
      lettres[n] = v.map(function (x) { return Math.round(x); });
    });
    if (o.croix) o.croix.split('').forEach(function (n) { MEP.croix(P[n][0], P[n][1], svg); });
    G.dessiner(svg, { points: P, segments: S, marques: o.marques, droits: o.droits, angles: o.angles, mesures: o.mesures, lettres: Object.assign(lettres, o.lettres), centre: o.centre });
    (o.noms || []).forEach(function (n) { G.ecrire(n, n[2], svg, 'lettre'); });
    return svg;
  };

  /* ---------- Étiquettes : une réserve pour les données, une pour les propriétés ---------- */

  // textes : { id: texte }, ordre : [id, …], cibles : { nom: { etiquette } }
  D.reserve = function (textes, ordre, cibles) {
    return { type: 'etiquettes', cibles: cibles, etiquettes: ordre.map(function (id) { return [id, D.ecrire(textes[id])]; }) };
  };
  D.compter = function (q, r, solution) { return Object.keys(solution).filter(function (n) { return r[n] !== solution[n]; }); };

  D.MILIEUX = {
    parallele: 'Si, dans un triangle, une droite passe par les milieux de deux côtés, alors cette droite (appelée droite des milieux) est parallèle au troisième côté de ce triangle.',
    longueur: 'Si, dans un triangle, un segment joint les milieux de deux côtés, alors sa longueur est égale à la moitié de celle du troisième côté de ce triangle.',
    reciproque: 'Si, dans un triangle, une droite passe par le milieu d’un côté et est parallèle à un deuxième côté, alors cette droite coupe le troisième côté en son milieu.'
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
