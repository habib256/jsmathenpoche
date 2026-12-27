/*
 * exercices/communs/6G6quadrillage.js — figures sur quadrillage ou papier pointé : axes à tracer, figures à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g6 = MEP.g6 = MEP.g6 || {};
  const COLONNES = 14, LIGNES = 8;
  g6.NOMBRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
  g6.erreurs = function (n) { return n === 1 ? 'Une erreur !' : g6.NOMBRES[n][0].toUpperCase() + g6.NOMBRES[n].slice(1) + ' erreurs !'; };

  /* ---------- Axes de l'original : (d1) verticale, (d2) horizontale, (d3) et (d4) diagonales des carrés 8 × 8 de gauche et de droite ---------- */

  g6.droite = function (nom, place) {
    return nom === 'd1' ? [[place, 0], [place, LIGNES]] : nom === 'd2' ? [[0, place], [COLONNES, place]] : nom === 'd3' ? [[0, 0], [8, 8]] : [[14, 0], [6, 8]];
  };
  g6.image = function (p, d) { return MEP.symetrique(p, MEP.ecrireDroite(d[0], d[1])); };
  g6.imageCase = function (c, d) { return g6.image([c[0] + .5, c[1] + .5], d).map(function (v) { return v - .5; }); };
  g6.imageSegment = function (s, d) { return [g6.image(s[0], d), g6.image(s[1], d)]; };
  const cle = function (p) { return p.join(';'); };

  // Des cases au hasard, dont aucune n'est sur l'axe ni symétrique d'une autre ; la symétrique est toujours dans le quadrillage.
  g6.tirerCases = function (alea, nombre, d) {
    const l = [], vues = {};
    while (l.length < nombre) {
      const c = [alea.entier(0, COLONNES - 1), alea.entier(0, LIGNES - 1)], i = g6.imageCase(c, d);
      if (i[0] < 0 || i[1] < 0 || i[0] >= COLONNES || i[1] >= LIGNES || cle(c) === cle(i) || vues[cle(c)]) continue;
      vues[cle(c)] = vues[cle(i)] = true;
      l.push(c);
    }
    return l;
  };
  // Tous les axes d'un ensemble de cases : seulement quatre directions possibles, par le centre de l'ensemble.
  g6.axesCases = function (cases) {
    const m = [0, 1].map(function (i) { return cases.reduce(function (s, c) { return s + c[i] + .5; }, 0) / cases.length; }), la = {};
    cases.forEach(function (c) { la[cle(c)] = true; });
    return [[1, 0], [0, 1], [1, 1], [1, -1]].filter(function (v) {
      const n = [-v[1], v[0]], k = n[0] * n[0] + n[1] * n[1];
      return cases.every(function (c) {
        const p = [c[0] + .5, c[1] + .5], t = 2 * ((p[0] - m[0]) * n[0] + (p[1] - m[1]) * n[1]) / k, i = [p[0] - t * n[0] - .5, p[1] - t * n[1] - .5], r = i.map(Math.round);
        return Math.abs(i[0] - r[0]) + Math.abs(i[1] - r[1]) < 1e-9 && la[cle(r)];
      });
    }).length;
  };

  /* ---------- Dessin ---------- */

  // droites : [{ nom: 'd1', d: [a, b] }]. Les noms sont dans la marge, où l'élève ne dessine pas.
  g6.dessinerAxes = function (parent, place, droites) {
    droites.forEach(function (o) {
      const a = place(o.d[0][0], o.d[0][1]), b = place(o.d[1][0], o.d[1][1]);
      MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, parent);
      if (!o.nom) return;
      const vertical = a[0] === b[0], horizontal = a[1] === b[1], x = horizontal ? a[0] - 11 : a[0] + (vertical ? 0 : b[0] > a[0] ? 6 : -6), y = horizontal ? a[1] : a[1] - 12;
      MEP.svg('text', Object.assign({ x: x, y: y, dy: '.35em', 'font-size': 18, 'font-weight': 'bold', style: 'fill:#a81414' }, horizontal ? { transform: 'rotate(-90 ' + x + ' ' + y + ')' } : {}), parent, '(' + o.nom + ')');
    });
  };
  const contour = function (points, place) { return 'M' + points.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L') + 'Z'; };
  // Cases coloriées ; style : 'quadrillage', 'contours' (cases séparées, sans quadrillage) ou 'plein' (sans contour).
  g6.dessinerCases = function (parent, place, cases, style) {
    if (style !== 'quadrillage') {
      const a = place(0, 0), b = place(COLONNES, LIGNES);
      MEP.svg('rect', { x: a[0] - 2, y: a[1] - 2, width: b[0] - a[0] + 4, height: b[1] - a[1] + 4, fill: '#fff', stroke: '#9aa9b7' }, parent);
    }
    cases.forEach(function (c) {
      MEP.svg('path', Object.assign({ 'class': 'coloriee', d: contour([c, [c[0] + 1, c[1]], [c[0] + 1, c[1] + 1], [c[0], c[1] + 1]], place) }, style === 'plein' ? { style: 'stroke:#f3b84b;stroke-width:1' } : {}), parent);
    });
  };
  // Petit trait double au milieu d'un segment : longueurs égales.
  g6.marquerEgalite = function (parent, a, b) {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n];
    [-3, 3].forEach(function (k) {
      const c = [m[0] + k * u[0], m[1] + k * u[1]];
      MEP.svg('path', { d: 'M' + (c[0] - 9 * u[1]) + ' ' + (c[1] + 9 * u[0]) + 'L' + (c[0] + 9 * u[1]) + ' ' + (c[1] - 9 * u[0]), stroke: '#1c2733', 'stroke-width': 2.2, fill: 'none' }, parent);
    });
  };
  g6.quadrillage = function (papier, champs, fond) { return { type: 'quadrillage', colonnes: COLONNES, lignes: LIGNES, papier: papier, champs: champs, fond: fond }; };
  g6.placerQuadrillage = function (q, zone, champ) { zone.append(champ('quadrillage')); };
  // Schéma d'aide : dessin(groupe, place) sur un petit quadrillage.
  g6.schemaQuadrillage = function (zone, colonnes, lignes, papier, titre, dessin) {
    MEP.dessinerQuadrillage(zone, { colonnes: colonnes, lignes: lignes, papier: papier, titre: titre, fond: dessin }).svg.setAttribute('class', 'schema');
  };
  g6.fleches = function (parent, place, paires) { // d'un point à son symétrique
    paires.forEach(function (p) { MEP.svg('path', { 'class': 'guide', d: 'M' + place(p[0][0], p[0][1]).join(' ') + 'L' + place(p[1][0], p[1][1]).join(' ') }, parent); });
  };

  /* ---------- Tracer un ou plusieurs axes ---------- */

  // q.axes : [[p, q], …] ; un axe : champ « axe », de genre droite ; plusieurs : champ « axes ».
  g6.exerciceTracerAxes = function (exo) {
    const nom = exo.plusieurs ? 'axes' : 'axe';
    return Object.assign({
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G6quadrillage'],
      messages: exo.plusieurs ? { manque: 'Mauvaise réponse : il manque un ou plusieurs axes !', trop: 'Mauvaise réponse : tu as tracé trop d’axes !', faux: 'Mauvaise réponse !' } : { faux: 'Mauvaise réponse !' },
      solution: function (q) { return { [nom]: MEP.ecrireDroites(q.axes) }; },
      verifier: function (q, r) {
        const t = r[nom], n = t ? t.split(' ').length : 0;
        if (!n) return 'vide';
        if (t === exo.solution(q)[nom]) return 'juste';
        return exo.plusieurs && n < q.axes.length ? 'manque' : exo.plusieurs && n > q.axes.length ? 'trop' : 'faux';
      },
      saisie: function (q) { return g6.quadrillage(exo.papier, { [nom]: { genre: exo.plusieurs ? 'droites' : 'droite' } }, function (g, place) { exo.dessiner(q, g, place); }); },
      figure: g6.placerQuadrillage
    }, exo);
  };

  /* ---------- Compléter une figure par des segments ---------- */

  // q : { base: [segments imprimés], traits: [segments à tracer], axes: [{ nom, d }] }
  g6.exerciceSegments = function (exo) {
    const nombre = function (r) { return r.figure ? r.figure.split(' ').length : 0; };
    return Object.assign({
      essais: 2,
      modules: ['quadrillage', 'exercices/communs/6G6quadrillage'],
      remarques: {
        vide: 'Trace un segment avant de valider !', incomplet: 'Ta figure est incomplète !',
        trop: function (q, r) { const n = nombre(r) - q.traits.length; return 'Tu as fait trop de traits ! Il faut en effacer ' + (g6.NOMBRES[n] || n) + ' !'; }
      },
      messages: { faux: function (q, r) { return g6.erreurs(exo.mauvais(q, r)); } },
      solution: function (q) { return { figure: MEP.ecrireSegments(q.traits) }; },
      mauvais: function (q, r) { const s = exo.solution(q).figure.split(' '); return r.figure.split(' ').filter(function (t) { return s.indexOf(t) < 0; }).length; },
      verifier: function (q, r) {
        const n = nombre(r);
        if (!n) return 'vide';
        if (n < q.traits.length) return 'incomplet';
        if (n > q.traits.length) return 'trop';
        // La figure finale compte : repasser sur un trait déjà imprimé n'est pas une faute.
        return MEP.ecrireSegments(q.base.concat(MEP.lireSegments(r.figure))) === MEP.ecrireSegments(q.base.concat(q.traits)) ? 'juste' : 'faux';
      },
      saisie: function (q) {
        return g6.quadrillage('points', { figure: { genre: 'segments' } }, function (g, place) {
          g6.dessinerAxes(g, place, q.axes);
          q.base.forEach(function (s) {
            MEP.svg('path', { 'class': 'trait epais', d: 'M' + place(s[0][0], s[0][1]).join(' ') + 'L' + place(s[1][0], s[1][1]).join(' ') }, g);
            s.forEach(function (p) { const e = place(p[0], p[1]); MEP.svg('circle', { cx: e[0], cy: e[1], r: 5, fill: '#1c2733' }, g); });
          });
        });
      },
      figure: g6.placerQuadrillage
    }, exo);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
