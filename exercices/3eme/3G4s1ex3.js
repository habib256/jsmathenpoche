/*
 * 3G4s1ex3.js — « Angles dans un cercle (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const CONSIGNES = ['Sélectionne les figures où l’on peut dire que l’angle intercepte l’arc de cercle tracé en rouge.', 'Sélectionne les figures où l’angle est un angle au centre.', 'Sélectionne les figures où l’angle est un angle inscrit.',
      'Sélectionne les figures où l’angle est un angle au centre qui intercepte l’arc rouge d’extrémités A et B.', 'Sélectionne les figures où l’angle est un angle inscrit qui intercepte l’arc rouge d’extrémités A et B.'];
    const EXPLICATIONS = ['L’arc intercepté est la partie du cercle située entre les deux côtés de l’angle marqué, d’un côté à l’autre.', 'Le sommet d’un angle au centre est le centre du cercle.', 'Le sommet d’un angle inscrit est sur le cercle, et ses deux côtés recoupent le cercle.',
      'Le sommet doit être le centre du cercle, et l’arc rouge doit être toute la partie du cercle située entre les côtés de l’angle marqué.', 'Le sommet doit être sur le cercle, et l’arc rouge doit être toute la partie du cercle située entre les côtés de l’angle.'];
    const bonnes = function (q) { return q.figures.filter(function (f) { return f.bon; }).map(function (f) { return f.id; }); };
    // s : sommet, 'O', en degrés sur le cercle, ou [degrés, distance au centre pour un rayon 1] ; a, b : points du cercle sur les côtés, l'angle marqué va de a à b
    //   dans le sens contraire des aiguilles d'une montre ; arc : [début, fin] de l'arc rouge, dans le même sens ; tangent : le second côté est tangent au cercle.
    const familles = function (numero) {
      const centre = [[10, 70], [0, 90], [20, 140], [0, 180], [0, 250], [0, 310], [0, 40], [0, 115]].map(function (x) { return { s: 'O', a: x[0], b: x[1] }; });
      const inscrit = [[180, -30, 30], [180, -70, 10], [160, -10, 50], [180, -90, 90], [180, -120, 100], [200, -20, 100], [180, 20, 70], [180, -100, 40]].map(function (x) { return { s: x[0], a: x[1], b: x[2] }; });
      const dedans = [[180, .5, -40, 40], [180, .45, -20, 80], [180, .6, -80, 20]].map(function (x) { return { s: [x[0], x[1]], a: x[2], b: x[3] }; }), dehors = [[180, 1.5, -28, 28], [180, 1.4, -10, 50]].map(function (x) { return { s: [x[0], x[1]], a: x[2], b: x[3] }; });
      const tangent = [{ s: 180, a: 20, tangent: true }, { s: 180, a: 0, tangent: true }];
      const arc = function (l, da, db) { return l.map(function (f) { return Object.assign({ arc: [f.a + (da || 0), f.b + (db || 0)] }, f); }); };
      const reste = function (l) { return l.map(function (f) { return Object.assign({ arc: [f.b, f.a + 360] }, f); }); }; // l'autre arc
      const suivant = function (l) { return l.map(function (f) { return Object.assign({ arc: [f.b, typeof f.s === 'number' ? f.s : f.b + Math.min(90, (f.a + 360 - f.b) / 2)] }, f); }); }; // l'arc d'à côté
      if (numero === 1) return { bon: arc(centre.slice(0, 5)).concat(arc(inscrit.slice(0, 6)), arc(dedans)), faux: reste([centre[0], centre[4], centre[7], centre[6]]).concat(suivant(inscrit.slice(0, 5)), suivant(centre.slice(1, 3)), suivant(dedans.slice(0, 1))) };
      if (numero === 2) return { bon: centre, faux: inscrit.slice(0, 5).concat(dedans, dehors) };
      if (numero === 3) return { bon: inscrit, faux: centre.slice(0, 4).concat(dedans, dehors, tangent) };
      if (numero === 4) return { bon: arc(centre), faux: arc(inscrit.slice(0, 5)).concat(reste([centre[0], centre[4], centre[2]]), arc(dedans.slice(0, 2)), suivant(centre.slice(0, 2))) };
      return { bon: arc(inscrit), faux: arc(centre.slice(0, 4)).concat(suivant(inscrit.slice(0, 5)), arc(dedans)) };
    };
    const dessiner = function (f, numero) {
      const M = [60, 58], R = 38, d = f.d, t = f.tour, sur = function (a, r) { return C.polaire(a + t, r || R, M); }, n1 = function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); };
      const S = d.s === 'O' ? M : typeof d.s === 'number' ? sur(d.s) : sur(d.s[0], d.s[1] * R), svg = MEP.svg('svg', { viewBox: '0 0 120 116', role: 'img', 'aria-label': 'Figure ' + f.id.slice(1), style: 'display:block;width:100%;max-height:170px' });
      MEP.svg('circle', { 'class': 'trait', cx: M[0], cy: M[1], r: R, fill: 'none' }, svg);
      MEP.svg('path', { 'class': 'trait', d: 'M57 55L63 61M63 55L57 61' }, svg);
      if (d.arc) { const e = d.arc[1] - d.arc[0]; MEP.svg('path', { d: 'M' + n1(sur(d.arc[0])) + 'A' + R + ' ' + R + ' 0 ' + (e > 180 ? 1 : 0) + ' 0 ' + n1(sur(d.arc[1])), style: 'fill:none;stroke:#c8102e;stroke-width:5' }, svg); }
      const vers = [sur(d.a), d.tangent ? [S[0] + (S[1] - M[1]), S[1] - (S[0] - M[0])] : sur(d.b)].map(function (p, i) { const l = Math.sqrt((p[0] - S[0]) * (p[0] - S[0]) + (p[1] - S[1]) * (p[1] - S[1])), long = d.tangent && i ? 46 : l + 15; return [(p[0] - S[0]) / l, (p[1] - S[1]) / l, Math.max(long, 34)]; });
      vers.forEach(function (v) { MEP.svg('path', { d: 'M' + n1(S) + 'L' + n1([S[0] + v[0] * v[2], S[1] + v[1] * v[2]]), style: 'fill:none;stroke:#0b4f9e;stroke-width:2.2' }, svg); });
      const g = d.s === 'O' && d.b - d.a > 180 ? 1 : 0, c = vers[0][0] * vers[1][1] - vers[0][1] * vers[1][0]; // sens du plus petit angle à l'écran
      MEP.svg('path', { d: 'M' + n1([S[0] + 12 * vers[0][0], S[1] + 12 * vers[0][1]]) + 'A12 12 0 ' + g + ' ' + (d.s === 'O' ? 0 : c > 0 ? 1 : 0) + ' ' + n1([S[0] + 12 * vers[1][0], S[1] + 12 * vers[1][1]]), style: 'fill:none;stroke:#0b4f9e;stroke-width:2' }, svg);
      if (numero > 3) [['A', d.arc[0]], ['B', d.arc[1]]].forEach(function (x) { const p = sur(x[1] + (x[0] === 'A' ? 13 : -13), R + 13); MEP.svg('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', style: 'font-size:15px;font-weight:bold' }, svg, x[0]); });
      return svg;
    };
    return C.exercice({
      id: '3G4s1ex3',
      titre: 'Angles dans un cercle (découverte)',
      tirer: function (numero, alea) {
        const genre = [1, 2, 4, 3, 5][numero - 1]; // ordre de l'original : la question 3 porte sur les angles au centre, la question 4 sur les angles inscrits
        const justes = alea.entier(3, 5), F = familles(genre), l = alea.parmi(justes, F.bon).map(function (f) { return [f, 1]; }).concat(alea.parmi(8 - justes, F.faux).map(function (f) { return [f, 0]; }));
        return { numero: genre, figures: alea.melange(l).map(function (f, i) { return { id: 'f' + (i + 1), bon: f[1], tour: alea.entier(0, 23) * 15, d: f[0] }; }) };
      },
      saisie: function (q) { return { type: 'cases', colonnes: 4, choix: q.figures.map(function (f) { return [f.id, dessiner(f, q.numero)]; }) }; },
      verifier: function (q, r) {
        const bons = bonnes(q), n = r.filter(function (x) { return bons.indexOf(x) >= 0; }).length, faux = r.length - n;
        if (!r.length) return 'vide';
        if (r.length === q.figures.length) return 'toutes';
        if (n === bons.length) return faux ? 'trop' : 'juste';
        return !faux ? 'manque' : n ? 'melange' : 'aucune';
      },
      solution: function (q) { return bonnes(q); },
      autresJustes: function () { return []; },
      exemples: function (q) {
        const b = bonnes(q), f = q.figures.filter(function (x) { return !x.bon; }).map(function (x) { return x.id; }), ranger = function (l) { return q.figures.map(function (x) { return x.id; }).filter(function (x) { return l.indexOf(x) >= 0; }); };
        return [[b.slice(1), 'manque'], [ranger(b.concat(f[0])), 'trop'], [ranger([b[0], f[0]]), 'melange'], [[f[0]], 'aucune'], [q.figures.map(function (x) { return x.id; }), 'toutes'], [[], 'vide']];
      },
      fautes: function () { return []; },
      figure: function (q, zone) { zone.hidden = true; },
      consigne: function (q) { return C.ps([CONSIGNES[q.numero - 1], 'La croix marque le centre du cercle.' + (q.numero === 2 || q.numero === 3 ? '' : ' L’arc rouge est le trait épais.')]); },
      explication: function (q) { return [C.p(EXPLICATIONS[q.numero - 1])]; },
      remarques: { vide: 'Tu dois sélectionner au moins une figure !' },
      messages: {
        trop: function (q, r) { const n = r.length - bonnes(q).length; return n > 1 ? 'Tu as sélectionné ' + n + ' figures de trop !' : 'Tu as sélectionné une figure de trop !'; },
        toutes: 'Toutes les figures ne conviennent pas !', manque: 'C’est bien, mais il en manque !', melange: 'Certaines figures conviennent, d’autres non !', aucune: 'Aucune de ces figures ne convient !', faux: 'Faux !'
      },
      aide: function (zone) { C.vocabulaire(zone); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
