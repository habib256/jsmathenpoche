/*
 * exercices/communs/4G6s3construire.js — triangles et points remarquables à construire sur la figure dynamique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.tep4G6s3 = {};
  const F = function () { return MEP.fig4G6; };
  T.MODULES = ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'];
  T.CACHE = { cache: true, inerte: true };

  /* ---------- Triangles (feuille de 720 sur 420, 45 unités pour une unité de l'original) ---------- */

  const dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  T.mesures = function (A, B, C) {
    const a = dist(B, C), b = dist(A, C), c = dist(A, B), angle = function (x, y, z) { return Math.acos(Math.max(-1, Math.min(1, (y * y + z * z - x * x) / (2 * y * z)))) * 180 / Math.PI; };
    const aire = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]));
    return { cotes: [a, b, c], angles: [angle(a, b, c), angle(b, a, c), angle(c, a, b)], hauteurs: [aire / a, aire / b, aire / c] };
  };
  T.dedans = function (p, marge) { return p[0] >= marge && p[0] <= 720 - marge && p[1] >= marge && p[1] <= 420 - marge; };
  // Triangle quelconque, assez grand, dont le point remarquable est sur la feuille, loin des sommets.
  // o : { cote, hauteur, centres: ['circonscrit', …], bon(mesures) }
  T.triangle = function (alea, o) {
    for (;;) {
      const p = function () { return [alea.entier(45, 675), alea.entier(45, 375)]; }, A = p(), B = p(), C = p(), m = T.mesures(A, B, C);
      if (Math.min.apply(null, m.cotes) < o.cote || Math.min.apply(null, m.hauteurs) < o.hauteur) continue;
      const s = m.angles.slice().sort(function (x, y) { return x - y; });
      if (s[1] - s[0] < 6 || s[2] - s[1] < 6 || Math.abs(s[2] - 90) < 4 || s[0] < 15 || !o.bon(m)) continue;
      if (o.centres.some(function (n) { const O = F().centre(n, A, B, C); return !T.dedans(O, 40) || [A, B, C].some(function (S) { return dist(O, S) < 40; }); })) continue;
      const Z = ['circonscrit', 'inscrit', 'gravite', 'orthocentre'].map(function (n) { return F().centre(n, A, B, C); });
      if (Z.some(function (u, i) { return Z.some(function (v, j) { return j > i && dist(u, v) < 14; }); })) continue; // les quatre points se distinguent à l'œil
      return { A: A, B: B, C: C };
    }
  };
  T.points = function (q, noms) { const o = {}; (noms || ['A', 'B', 'C']).forEach(function (n) { o[n] = ['point', q[n][0], q[n][1]]; }); return o; };
  // Position exacte d'un point remarquable du triangle abc : objet caché, comparé au point construit.
  T.cible = function (nom, a, b, c) { return ['calcul', function (g) { const t = [a || 'A', b || 'B', c || 'C'].map(function (n) { return g.point(n); }); return t.every(Boolean) ? F().centre(nom, t[0], t[1], t[2]) : null; }, T.CACHE]; };
  // Les sommets se déplacent, mais le triangle ne s'aplatit pas.
  T.accepte = function (g) {
    const P = ['A', 'B', 'C'].map(function (n) { return g.point(n); }), m = T.mesures(P[0], P[1], P[2]);
    return Math.min.apply(null, m.angles) > 10 && Math.min.apply(null, m.cotes) > 60;
  };
  T.oeil = function (g, n) { const p = g.point(n); return ['point', Math.round(p[0]), Math.round(p[1])]; };

  // Points remarquables O, G et H affichés, calculés d'après A, B, C.
  T.remarquables = function (noms) {
    const o = {}, D = { O: ['circonscrit', [22, 14]], G: ['gravite', [-24, 0]], H: ['orthocentre', [22, -14]] };
    noms.forEach(function (n) { o[n] = ['calcul', T.cible(D[n][0])[1], { lettre: D[n][1] }]; });
    return o;
  };
  // Places qui rendent le triangle ABC équilatéral, pour chaque sommet : objets cachés où le doigt se cale.
  T.equilateral = function (objets) {
    const l = [];
    [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']].forEach(function (c, i) { ['direct', 'indirect'].forEach(function (sens, j) { const n = 'e' + i + j; objets[n] = ['image', c[1], 'rotation', c[0], 60, sens, T.CACHE]; l.push(n); }); });
    return l;
  };

  /* ---------- Constructions ---------- */

  // Solution : deux droites remarquables et leur point commun, nommé p.
  T.construire = function (nom, p) {
    const o = {};
    if (nom === 'gravite') { o.p1 = ['milieu', 'A', 'B']; o.p2 = ['milieu', 'A', 'C']; o.d1 = ['droite', 'C', 'p1']; o.d2 = ['droite', 'B', 'p2']; }
    else if (nom === 'orthocentre') { o.d1 = ['perpendiculaire', 'BC', 'A']; o.d2 = ['perpendiculaire', 'AC', 'B']; }
    else if (nom === 'circonscrit') { o.d1 = ['mediatrice', 'A', 'B']; o.d2 = ['mediatrice', 'A', 'C']; }
    else { o.d1 = ['bissectrice', 'B', 'A', 'C']; o.d2 = ['bissectrice', 'A', 'B', 'C']; }
    o[p] = ['intersection', 'd1', 'd2'];
    return o;
  };
  T.EXPLIQUER = {
    circonscrit: 'Le centre du cercle circonscrit est le point de concours des médiatrices des côtés. Il suffit d’en tracer deux.',
    inscrit: 'Le centre du cercle inscrit est le point de concours des bissectrices des angles. Il suffit d’en tracer deux.',
    gravite: 'Le centre de gravité est le point de concours des médianes. Il suffit d’en tracer deux.',
    orthocentre: 'L’orthocentre est le point de concours des hauteurs. Il suffit d’en tracer deux.'
  };

  // Le triangle de sommets a, b, c est-il tracé par l'élève : outil « Triangle », ou trois segments ?
  T.triangleTrace = function (g, noms) {
    const P = noms.map(function (n) { return g.point(n); }), pres = function (p, q) { return !!p && !!q && dist(p, q) < 1; };
    const cotes = [[0, 1], [1, 2], [0, 2]];
    return g.unTrace(function (n) { const o = g.objet(n); return o.type === 'polygone' && P.every(function (p) { return o.points.some(function (s) { return pres(s, p); }); }); }) ||
      cotes.every(function (c) { return g.unTrace(function (n) { const o = g.objet(n); return o.type === 'segment' && (pres(o.a, P[c[0]]) && pres(o.b, P[c[1]]) || pres(o.b, P[c[0]]) && pres(o.a, P[c[1]])); }); });
  };
  // Points nommés à deux places : 'absent', 'echange', true, ou les codes donnés pour le premier, le second, les deux.
  T.deuxPoints = function (g, noms, buts, codes) {
    if (!noms.every(function (n) { return g.existe(n); })) return 'absent';
    const u = g.confondus(noms[0], buts[0]), v = g.confondus(noms[1], buts[1]);
    if (u && v) return true;
    if (g.confondus(noms[0], buts[1]) && g.confondus(noms[1], buts[0])) return 'echange';
    return u ? codes[1] : v ? codes[0] : codes[2];
  };

  /* ---------- Aides ---------- */

  T.p = function () { return MEP.html('p', {}, [].slice.call(arguments)); };
  T.liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); })); };
  T.OUTILS = {
    droite: 'Outil « Droite » : touche deux points.', segment: 'Outil « Segment » : touche les deux extrémités.', milieu: 'Outil « Milieu » : touche les deux extrémités du segment.',
    intersection: 'Outil « Intersection » : touche les deux lignes qui se coupent.', perpendiculaire: 'Outil « Perpendiculaire » : touche la droite ou le côté, puis le point par où passe la perpendiculaire.',
    parallele: 'Outil « Parallèle » : touche la droite ou le côté, puis le point par où passe la parallèle.', mediatrice: 'Outil « Médiatrice » : touche les deux extrémités du segment.',
    bissectrice: 'Outil « Bissectrice » : touche trois points, le sommet de l’angle en deuxième.', cercle: 'Outil « Cercle » : touche le centre, puis un point du cercle.',
    symetrique: 'Outil « Symétrique » : touche l’objet, puis le centre ou l’axe de la symétrie.', polygone: 'Outil « Triangle » : touche les trois sommets.', nommer: 'Outil « Nommer » : touche l’objet, puis choisis son nom.'
  };
  T.aideOutils = function (zone, outils) { zone.append(T.p('Comment se servir des outils :'), T.liste(outils.map(function (n) { return T.OUTILS[n]; }))); };
})(typeof window !== 'undefined' ? window : global);
