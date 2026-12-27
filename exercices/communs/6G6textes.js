/*
 * exercices/communs/6G6textes.js — phrases à étiquettes, segments codés et médiatrices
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
  /* ---------- Dessin d'un segment et de sa médiatrice ---------- */

  const uni = g6.direction = function (a, b) { const n = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; };
  // Repère tourné : renvoie la place, dans la figure, du point de coordonnées (u, v).
  g6.repere = function (centre, degres) {
    const c = Math.cos(degres * Math.PI / 180), s = Math.sin(degres * Math.PI / 180);
    return function (u, v) { return [centre[0] + u * c - v * s, centre[1] + u * s + v * c]; };
  };
  const encre = { stroke: '#1c2733', 'stroke-width': 2.4, fill: 'none' };
  // Marque au milieu du segment [ab] : un, deux ou trois petits traits.
  g6.marque = function (svg, a, b, traits) {
    const u = uni(a, b);
    for (let i = 0; i < traits; i++) {
      const k = 7 * (i - (traits - 1) / 2), c = [(a[0] + b[0]) / 2 + k * u[0], (a[1] + b[1]) / 2 + k * u[1]];
      MEP.svg('path', Object.assign({ d: 'M' + (c[0] - 10 * u[1]) + ' ' + (c[1] + 10 * u[0]) + 'L' + (c[0] + 10 * u[1]) + ' ' + (c[1] - 10 * u[0]) }, encre), svg);
    }
  };
  // Petit carré en p, dans l'angle formé par les directions de a et de b.
  g6.angleDroit = function (svg, p, a, b) {
    const u = uni(p, a), v = uni(p, b), t = 15, q = function (i, j) { return (p[0] + t * (i * u[0] + j * v[0])) + ' ' + (p[1] + t * (i * u[1] + j * v[1])); };
    MEP.svg('path', Object.assign({ d: 'M' + q(1, 0) + 'L' + q(1, 1) + 'L' + q(0, 1) }, encre), svg);
  };
  g6.point = function (svg, p, nom, dx, dy) { MEP.croix(p[0], p[1], svg); MEP.lettre(p[0] + dx, p[1] + dy, nom, svg); };
  // Segment [AB], de demi-longueur h, et sa médiatrice codée, nommée (d).
  g6.schemaMediatrice = function (zone, o) {
    const h = MEP.svg('svg', { viewBox: '0 0 420 ' + (o.hauteur || 200), 'class': o.classe || '', role: 'img', 'aria-label': 'Segment [' + o.noms.join('') + '] et sa médiatrice (d), avec son codage' }, zone);
    const P = g6.repere([210, (o.hauteur || 200) / 2 + (o.bas || 0)], o.degres || 0), A = P(-120, 0), B = P(120, 0), M = P(0, 0);
    MEP.trait(A, B, h);
    MEP.trait(P(0, -(o.haut || 85)), P(0, 85 - (o.bas || 0)), h);
    g6.marque(h, A, M, 2); g6.marque(h, M, B, 2); g6.angleDroit(h, M, B, P(0, -50));
    g6.point(h, A, o.noms[0], -14, -18); g6.point(h, B, o.noms[1], 14, -18);
    const n = P(20, -(o.haut || 85) + 12);
    MEP.lettre(n[0], n[1], '(d)', h);
    return { svg: h, P: P, A: A, B: B, M: M };
  };

  /* ---------- Phrases à compléter avec des étiquettes ---------- */

  // exo.phrases : { numéro de question: { texte: '{a} du segment…', attendu: { a: id }, mots: { a: { id: texte } }, justes: [autres réponses] } }
  // exo.mots : [[id, texte], …] ; exo.precis : mots qu'« axe de symétrie » remplace sans être faux, mais sans être précis.
  g6.exercicePhrases = function (exo) {
    const phrase = function (q) { return exo.phrases[q.phrase]; }, places = function (q) { return Object.keys(phrase(q).attendu); };
    const pareil = function (r, a) { return Object.keys(a).every(function (p) { return r[p] === a[p]; }); };
    const fausses = function (q, r) { const a = phrase(q).attendu; return places(q).filter(function (p) { return r[p] !== a[p]; }); };
    return Object.assign({
      questions: 5,
      essais: 2,
      modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/6G6textes'],
      remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'Ta réponse est incomplète !' },
      messages: { erreur1: 'Une erreur !', erreur2: 'Deux erreurs !' },
      tirer: function (numero, alea) { return { phrase: numero, lettres: alea.lettres(2), ordre: alea.melange(exo.mots.map(function (m) { return m[0]; })) }; },
      solution: function (q) { return phrase(q).attendu; },
      autresJustes: function (q) { return phrase(q).justes || []; },
      verifier: function (q, r) {
        const vides = places(q).filter(function (p) { return !r[p]; }).length, f = fausses(q, r), a = phrase(q).attendu;
        if (vides) return vides === places(q).length ? 'vide' : 'incomplet';
        if (!f.length || exo.autresJustes(q).some(function (j) { return pareil(r, j); })) return 'juste';
        if (phrase(q).inverse && pareil(r, phrase(q).inverse)) return 'inverse';
        return f.every(function (p) { return r[p] === 'axe' && exo.precis.indexOf(a[p]) >= 0; }) ? 'precis' : 'erreur' + f.length;
      },
      fautes: fausses,
      nommer: function (q, t) { return t.replace(/\bAB\b/g, q.lettres.join('')).replace(/\bA et B\b/g, q.lettres.join(' et ')); },
      consigne: function (q, champ) {
        const morceaux = exo.nommer(q, phrase(q).texte).split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; });
        return [MEP.html('p', {}, 'Complète la phrase avec les étiquettes.'), MEP.html('p', { 'class': 'phrase' }, morceaux)];
      },
      saisie: function (q) {
        const mot = function (id) { return exo.mots.filter(function (m) { return m[0] === id; })[0][1]; };
        return { type: 'etiquettes', plusieurs: true, cibles: places(q), etiquettes: q.ordre.map(function (id) { return [id, mot(id)]; }),
          libelle: function (id, place) { return (phrase(q).mots[place] || {})[id] || mot(id); } };
      },
      exemples: function (q) {
        const a = phrase(q).attendu, p = places(q), avec = function (r) { return Object.assign({}, a, r); };
        const partout = p.reduce(function (r, n) { r[n] = exo.intrus[0]; return r; }, {});
        const l = [[avec({ [p[0]]: exo.intrus[0] }), 'erreur1'], [avec({ [p[0]]: exo.intrus[1] }), 'erreur1'], [partout, 'erreur' + fausses(q, partout).length], [avec({ [p[1]]: '' }), 'incomplet']];
        if (exo.precis.indexOf(a.b) >= 0) l.push([avec({ b: 'axe' }), 'precis']);
        if (phrase(q).inverse) l.push([phrase(q).inverse, 'inverse']);
        return l;
      }
    }, exo);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
