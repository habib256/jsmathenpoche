/*
 * exercices/communs/4G3cercles.js — triangles, cercles inscrits, circonscrits et exinscrits (chapitre 4G3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const Q = MEP.q3 = MEP.q3 || {};
  const G = MEP.g3 = MEP.g3 || {};
  const rond = function (P) { const r = {}; Object.keys(P).forEach(function (k) { r[k] = G.arrondi(P[k]); }); return r; };
  const triangle = function (A, B, C) { return { A: A, B: B, C: C }; };

  // Triangle dont le cercle circonscrit tient dans la feuille. nature : quelconque, obtus, rectangle, isocele, equilateral.
  Q.triangleCirconscrit = function (alea, nature) {
    for (;;) {
      let a, b; // angles de sommets A et B
      if (nature === 'equilateral') a = b = 60;
      else if (nature === 'rectangle') { a = 90; b = alea.entier(25, 65); if (Math.abs(b - 45) < 6) continue; }
      else if (nature === 'isocele') { a = alea.entier(35, 82); if (Math.abs(a - 60) < 8) continue; b = (180 - a) / 2; }
      else if (nature === 'obtus') { a = alea.entier(102, 125); b = alea.entier(22, 50); }
      else { a = alea.entier(42, 82); b = alea.entier(42, 82); }
      const c = 180 - a - b;
      if (c < 20 || nature === 'quelconque' && (c > 82 || Math.abs(a - b) < 5 || Math.abs(a - c) < 5 || Math.abs(b - c) < 5)) continue;
      const o = [360 + alea.entier(-60, 60), 210 + alea.entier(-15, 15)], r = alea.entier(42, 54) * 3, t = alea.entier(0, 359), k = { c: o, r: r };
      const P = rond(triangle(Q.polaire(o, r, t), Q.polaire(o, r, t + 2 * c), Q.polaire(o, r, t - 2 * b)));
      if (Q.tient(k, 14)) return P;
    }
  };
  // Triangle dont le cercle inscrit est assez grand pour être tracé au compas.
  Q.triangleInscrit = function (alea, nature) {
    for (;;) {
      let a, b;
      if (nature === 'equilateral') a = b = 60;
      else if (nature === 'rectangle') { a = 90; b = alea.entier(32, 58); if (Math.abs(b - 45) < 5) continue; }
      else if (nature === 'isocele') { a = alea.entier(40, 100); if (Math.abs(a - 60) < 8) continue; b = (180 - a) / 2; }
      else { a = alea.entier(42, 95); b = alea.entier(42, 95); }
      const c = 180 - a - b;
      if (c < 35 || nature === 'quelconque' && (Math.abs(a - b) < 6 || Math.abs(a - c) < 6 || Math.abs(b - c) < 6 || Math.abs(a - 90) < 5 || Math.abs(b - 90) < 5)) continue;
      const o = [360 + alea.entier(-60, 60), 210], r = alea.entier(180, 215), t = alea.entier(0, 359);
      let P = triangle(Q.polaire(o, r, t), Q.polaire(o, r, t + 2 * c), Q.polaire(o, r, t - 2 * b));
      const ys = 'ABC'.split('').map(function (n) { return P[n][1]; }), d = 210 - (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      'ABC'.split('').forEach(function (n) { P[n] = [P[n][0], P[n][1] + d]; });
      P = rond(P);
      const k = Q.inscrit(P);
      if (G.dedans([P.A, P.B, P.C], 42) && k.r >= 54) return P;
    }
  };
  // Triangle dont les trois cercles exinscrits tiennent dans la feuille.
  Q.triangleExinscrit = function (alea) {
    for (;;) {
      const r = alea.entier(56, 72), a = alea.entier(48, 74), b = alea.entier(48, 74), c = 180 - a - b, t = alea.entier(0, 359), o = [360 + alea.entier(-40, 40), 210 + alea.entier(-40, 40)];
      if (c < 48 || c > 74) continue;
      const P = rond(triangle(Q.polaire(o, r, t), Q.polaire(o, r, t + 2 * c), Q.polaire(o, r, t - 2 * b)));
      if ('ABC'.split('').every(function (s) { return Q.tient(Q.exinscrit(P, s), 8); })) return P;
    }
  };

  /* ---------- Étapes ---------- */

  Q.etapesCirconscrit = function (q) {
    const P = q.P, k = Q.circonscrit(P), d = function (t) { return Q.dire(q, t); }, l = [['AB', 'BC'], ['AB', 'AC'], ['AC', 'BC']].map(function (c) {
      return { c: c, e: Math.min(G.distance(P[c[0][0]], P[c[0][1]]), G.distance(P[c[1][0]], P[c[1][1]])) };
    }).sort(function (u, v) { return v.e - u.e; })[0].c;
    const m = function (c) { return Q.etapesMediatrice(P[c[0]], P[c[1]], 'Médiatrice de [' + d(c) + ']', G.distance(P[c[0]], P[c[1]]) / 2 * 0.8 + 12); };
    return m(l[0]).concat(m(l[1]), Q.etapeCercle(k.c, P.A, 'Les médiatrices se coupent en O, à égale distance des trois sommets : le cercle de centre O qui passe par ' + d('A') + ' passe aussi par ' + d('B') + ' et ' + d('C') + '.', 'O'));
  };
  Q.etapesInscrit = function (q) {
    const P = q.P, k = Q.inscrit(P), d = function (t) { return Q.dire(q, t); }, H = Q.pied(k.c, P.A, P.B);
    return Q.etapesBissectrice(P.A, P.B, P.C, 'Bissectrice de l’angle de sommet ' + d('A')).concat(Q.etapesBissectrice(P.B, P.A, P.C, 'Bissectrice de l’angle de sommet ' + d('B'), 'droite', 0, true),
      Q.etapePied(k.c, P.A, P.B, 'Les bissectrices se coupent au centre du cercle. L’équerre donne le rayon : c’est la distance du centre à la droite (' + d('AB') + ').'),
      Q.etapeCercle(k.c, H, 'On trace le cercle : il touche chaque côté en un seul point.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
