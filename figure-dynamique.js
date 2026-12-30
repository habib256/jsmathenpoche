/*
 * figure-dynamique.js — figure dynamique : calcul des objets, mesures et vérifications (sans affichage)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/figure-dynamique.md. L'écran est dans figure-dynamique-ecran.js, les outils de
// construction dans figure-dynamique-outils.js, chargés avec ce fichier.
// Unités de la feuille : 720 × 420, y vers le bas, 30 unités = 1 cm. Une figure est jugée à une tolérance près (MEP.geo.TOL),
// comme avec les instruments ; une mesure montrée ou relevée est un nombre décimal exact (nombres.js), arrondi une seule fois.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('figure-dynamique', { requiert: ['nombres', 'surface', 'instruments', 'formules', 'repere', 'figure-dynamique-ecran', 'figure-dynamique-outils'], styles: ['figure-dynamique'] });
  const I = MEP.figureInterne = { LARGE: 720, HAUTE: 420 };
  const RIEN = null;

  /* ---------- Description et réponse ---------- */

  const estOptions = function (v) { return !!v && typeof v === 'object' && !Array.isArray(v); };
  const estPoint = function (v) { return Array.isArray(v) && typeof v[0] === 'number'; };
  // Description complète, ou seulement ses objets ; un objet s'écrit ['type', …, { options }].
  const lireDescription = I.description = function (d) {
    if (d && d.fdLue) return d;
    const r = Object.assign({ fdLue: true }, d && estOptions(d.objets) ? d : { objets: d });
    const libres = Object.keys(r.objets).filter(function (n) { return r.objets[n][0] === 'point' || r.objets[n][0] === 'sur'; });
    if (!r.mobiles) r.mobiles = libres;
    r.mobiles.forEach(function (n) { if (libres.indexOf(n) < 0) throw new Error('Figure dynamique : le point mobile ' + n + ' doit être un « point » ou un « sur »'); });
    return r;
  };
  I.options = function (def) { const o = def[def.length - 1]; return estOptions(o) ? o : {}; };
  const arguments_ = function (def) { return estOptions(def[def.length - 1]) ? def.slice(1, -1) : def.slice(1); };

  const nombre = function (v, d) { const p = Math.pow(10, d); return Math.round(v * p) / p + 0; };
  I.nombre = nombre;
  // Réponse : 'A:100;200 M:0.3' (positions) et 'p=parallele(d,C)' (objets construits), séparés par une espace.
  const lireReponse = I.lireReponse = function (texte) { // -> { positions, objets }, ou null si elle est illisible
    const r = { positions: {}, objets: {} };
    const juste = String(texte || '').split(' ').filter(function (t) { return t; }).every(function (t) {
      let m = /^([^=:]+):(-?[\d.]+)(?:;(-?[\d.]+))?$/.exec(t);
      if (m) { r.positions[m[1]] = m[3] === undefined ? Number(m[2]) : [Number(m[2]), Number(m[3])]; return true; }
      m = /^([^=:]+)=([a-z-]+)\(([^()]*)\)$/.exec(t);
      if (!m || !TYPES[m[2]]) return false;
      r.objets[m[1]] = [m[2]].concat(m[3].split(',').map(function (a) { return /^-?[\d.]+$/.test(a) ? Number(a) : a; }));
      return true;
    });
    return juste ? r : null;
  };
  const ecrirePosition = I.ecrirePosition = function (n, v) { return n + ':' + (Array.isArray(v) ? nombre(v[0], 1) + ';' + nombre(v[1], 1) : nombre(v, 5)); };
  I.ecrireObjet = function (n, def) { return n + '=' + def[0] + '(' + def.slice(1).map(function (a) { return typeof a === 'number' ? nombre(a, 5) : a; }).join(',') + ')'; };

  /* ---------- Calcul des objets ---------- */

  const geo = function () { return MEP.geo; };
  const estLigne = function (o) { return !!o && (o.type === 'segment' || o.type === 'droite' || o.type === 'demi-droite'); };
  const estRond = function (o) { return !!o && (o.type === 'cercle' || o.type === 'arc'); };
  I.estLigne = estLigne;
  I.estRond = estRond;
  const ligne = function (type, a, b) { return a && b && geo().distance(a, b) > 1e-6 ? { type: type, a: a, b: b } : RIEN; };
  const pt = function (p) { return p && isFinite(p[0]) && isFinite(p[1]) ? { type: 'point', p: p } : RIEN; };

  // Point d'un support : t de 0 à 1 sur [AB] (au-delà sur une droite), en degrés sur un cercle (sens des aiguilles, 0 à droite).
  const lieu = I.lieu = function (s, t) {
    if (!s) return RIEN;
    if (estLigne(s)) return [s.a[0] + t * (s.b[0] - s.a[0]), s.a[1] + t * (s.b[1] - s.a[1])];
    return estRond(s) ? geo().polaire(s.centre, s.rayon, t) : RIEN;
  };
  const borner = I.borner = function (s, t) { // garde le point sur la partie tracée
    if (s.type === 'segment') return Math.max(0, Math.min(1, t));
    if (s.type === 'demi-droite') return Math.max(0, t);
    if (s.type !== 'arc') return t;
    const g = geo(), milieu = s.depart + s.balayage / 2, e = g.ecartAngle(milieu, t), m = Math.abs(s.balayage) / 2;
    return milieu + Math.max(-m, Math.min(m, e));
  };
  I.parametre = function (s, p) { // t du point du support le plus proche de p
    if (estRond(s)) return borner(s, geo().cap(s.centre, p));
    const ux = s.b[0] - s.a[0], uy = s.b[1] - s.a[1];
    return borner(s, ((p[0] - s.a[0]) * ux + (p[1] - s.a[1]) * uy) / (ux * ux + uy * uy));
  };

  // Points communs, toujours dans le même ordre quand la figure se déforme ; null : le point n'existe pas (ou est hors du tracé).
  const croiser = I.croiser = function (o, q) {
    const g = geo();
    if (!o || !q) return [];
    if (estRond(o) && estLigne(q)) return croiser(q, o);
    let r = [];
    if (estLigne(o) && estLigne(q)) {
      const ux = o.b[0] - o.a[0], uy = o.b[1] - o.a[1], vx = q.b[0] - q.a[0], vy = q.b[1] - q.a[1], d = ux * vy - uy * vx;
      if (Math.abs(d) < 1e-7 * Math.hypot(ux, uy) * Math.hypot(vx, vy)) return [];
      const t = ((q.a[0] - o.a[0]) * vy - (q.a[1] - o.a[1]) * vx) / d;
      r = [[o.a[0] + t * ux, o.a[1] + t * uy]];
    } else if (estLigne(o) && estRond(q)) {
      const h = g.projete(q.centre, o.a, o.b), d = g.distance(h, q.centre);
      if (d > q.rayon + 1e-6) return [];
      const e = Math.sqrt(Math.max(0, q.rayon * q.rayon - d * d)), c = g.cap(o.a, o.b);
      r = [g.polaire(h, e, c), g.polaire(h, -e, c)];
    } else if (estRond(o) && estRond(q)) {
      const d = g.distance(o.centre, q.centre), c = g.cap(o.centre, q.centre);
      if (d < 1e-6 || d > o.rayon + q.rayon + 1e-6 || d < Math.abs(o.rayon - q.rayon) - 1e-6) return [];
      const x = (d * d + o.rayon * o.rayon - q.rayon * q.rayon) / (2 * d), e = Math.sqrt(Math.max(0, o.rayon * o.rayon - x * x)), h = g.polaire(o.centre, x, c);
      r = [g.polaire(h, e, c + 90), g.polaire(h, -e, c + 90)];
    }
    return r.map(function (p) { return g.dansTrace(o, p, .5) && g.dansTrace(q, p, .5) ? p : null; });
  };

  // Transformation d'un point : ['rotation', O, degrés, 'direct' | 'indirect'], ['translation', A, B], ['homothetie', O, k], ['centrale', O], ['axiale', d].
  const transformation = function (genre, a, c) {
    const g = geo();
    if (genre === 'rotation') {
      const O = c.P(a[0]), d = a[2] === 'indirect' ? a[1] : -a[1]; // direct : sens contraire des aiguilles d'une montre
      return O && { point: function (p) { return g.polaire(O, g.distance(O, p), g.cap(O, p) + d); }, k: 1 };
    }
    if (genre === 'translation') {
      const v = a.length > 1 ? null : c.O(a[0]), A = v ? v.a : c.P(a[0]), B = v ? v.b : c.P(a[1]);
      return A && B && { point: function (p) { return [p[0] + B[0] - A[0], p[1] + B[1] - A[1]]; }, k: 1 };
    }
    if (genre === 'homothetie' || genre === 'centrale') {
      const O = c.P(a[0]), k = genre === 'centrale' ? -1 : typeof a[1] === 'function' ? a[1](c.g) : a[1];
      return O && { point: function (p) { return [O[0] + k * (p[0] - O[0]), O[1] + k * (p[1] - O[1])]; }, k: Math.abs(k) };
    }
    if (genre === 'axiale') {
      const d = a.length > 1 ? c.D([a[0], a[1]]) : c.D(a[0]);
      return d && { point: function (p) { return g.symetrique(p, d.a, d.b); }, k: 1 };
    }
    throw new Error('Figure dynamique : transformation inconnue, ' + genre);
  };
  const transformer = function (o, t) {
    if (!o || !t) return RIEN;
    if (o.type === 'point') return pt(t.point(o.p));
    if (estLigne(o)) return Object.assign({}, o, { a: t.point(o.a), b: t.point(o.b) });
    if (o.type === 'polygone') return { type: 'polygone', points: o.points.map(t.point) };
    if (o.type === 'cercle') return { type: 'cercle', centre: t.point(o.centre), rayon: o.rayon * t.k };
    if (o.type !== 'arc') return RIEN;
    const u = t.point(lieu(o, o.depart)), m = t.point(lieu(o, o.depart + o.balayage / 2)), C = t.point(o.centre), d = geo().cap(C, u);
    return { type: 'arc', centre: C, rayon: o.rayon * t.k, depart: d, balayage: Math.abs(o.balayage) * (geo().ecartAngle(d, geo().cap(C, m)) < 0 ? -1 : 1) };
  };

  // Chaque type : (arguments, c) -> objet géométrique, ou null s'il n'existe pas dans cette position.
  // c : P(x) point, D(x) ligne, R(x) cercle, O(x) objet, pos (position du point libre), g (la figure).
  const TYPES = {
    point: function (a, c) { return pt(c.pos || [a[0], a[1]]); },
    sur: function (a, c) { const s = c.O(a[0]); return pt(lieu(s, c.pos === undefined ? a[1] || 0 : c.pos)); },
    milieu: function (a, c) { const s = a.length < 2 && c.O(a[0]), A = s ? s.a : c.P(a[0]), B = s ? s.b : c.P(a[1]); return A && B ? pt(geo().milieu(A, B)) : RIEN; },
    // intersection(o, q, 1 ou 2) ; un nom de point en troisième : le point commun qui n'est pas celui-là
    intersection: function (a, c) {
      const l = croiser(c.O(a[0]), c.O(a[1])), autre = typeof a[2] === 'string' && c.P(a[2]);
      if (autre) { const v = l.filter(function (p) { return p; }).sort(function (p, q) { return geo().distance(q, autre) - geo().distance(p, autre); }); return pt(v[0]); }
      return pt(a[2] === 2 ? l[1] : a[2] === 1 ? l[0] : l[0] || l[1]);
    },
    projete: function (a, c) { const p = c.P(a[0]), d = c.D(a[1]); return p && d ? pt(geo().projete(p, d.a, d.b)) : RIEN; },
    centre: function (a, c) { const r = c.R(a[0]); return r ? pt(r.centre) : RIEN; },
    calcul: function (a, c) { return pt(a[0](c.g)); },
    symetrique: function (a, c) { const s = a.length > 2 ? c.D([a[1], a[2]]) : c.O(a[1]); return s ? transformer(c.O(a[0]), transformation(s.type === 'point' ? 'centrale' : 'axiale', [s.type === 'point' ? s.p : a.length > 2 ? [a[1], a[2]] : a[1]], c)) : RIEN; },
    image: function (a, c) { return transformer(c.O(a[0]), transformation(a[1], a.slice(2), c)); },
    segment: function (a, c) { return ligne('segment', c.P(a[0]), c.P(a[1])); },
    droite: function (a, c) { return ligne('droite', c.P(a[0]), c.P(a[1])); },
    'demi-droite': function (a, c) { return ligne('demi-droite', c.P(a[0]), c.P(a[1])); },
    vecteur: function (a, c) { const s = ligne('segment', c.P(a[0]), c.P(a[1])); if (s) s.vecteur = true; return s; },
    parallele: function (a, c) { const d = c.D(a[0]), p = c.P(a[1]); return d && p ? ligne('droite', p, geo().polaire(p, 100, geo().cap(d.a, d.b))) : RIEN; },
    perpendiculaire: function (a, c) { const d = c.D(a[0]), p = c.P(a[1]); return d && p ? ligne('droite', p, geo().polaire(p, 100, geo().cap(d.a, d.b) + 90)) : RIEN; },
    mediatrice: function (a, c) { const s = a.length < 2 && c.O(a[0]), A = s ? s.a : c.P(a[0]), B = s ? s.b : c.P(a[1]), m = A && B && geo().milieu(A, B); return m && ligne('droite', A, B) ? ligne('droite', m, geo().polaire(m, 100, geo().cap(A, B) + 90)) : RIEN; },
    bissectrice: function (a, c) { const A = c.P(a[0]), S = c.P(a[1]), B = c.P(a[2]); if (!ligne('droite', S, A) || !ligne('droite', S, B)) return RIEN; const u = geo().cap(S, A); return ligne('droite', S, geo().polaire(S, 100, u + geo().ecartAngle(u, geo().cap(S, B)) / 2)); },
    tangente: function (a, c) { const r = c.R(a[0]), p = c.P(a[1]); return r && ligne('droite', r.centre, p) ? ligne('droite', p, geo().polaire(p, 100, geo().cap(r.centre, p) + 90)) : RIEN; },
    // cercle(O, A) passe par A ; cercle(O, 90) rayon en unités ; cercle(O, A, B) rayon AB
    cercle: function (a, c) { const O = c.P(a[0]), u = c.P(a.length > 2 ? a[1] : O), v = typeof a[1] === 'number' ? 0 : c.P(a.length > 2 ? a[2] : a[1]), r = typeof a[1] === 'number' ? a[1] : u && v ? geo().distance(u, v) : 0; return O && r > 1e-6 ? { type: 'cercle', centre: O, rayon: r } : RIEN; },
    diametre: function (a, c) { const A = c.P(a[0]), B = c.P(a[1]); return ligne('segment', A, B) ? { type: 'cercle', centre: geo().milieu(A, B), rayon: geo().distance(A, B) / 2 } : RIEN; },
    circonscrit: function (a, c) { const O = c.calc(['intersection', ['mediatrice', a[0], a[1]], ['mediatrice', a[1], a[2]]]), A = c.P(a[0]); return O ? { type: 'cercle', centre: O.p, rayon: geo().distance(O.p, A) } : RIEN; },
    // arc(O, A, B) : petit arc de A vers B ; 'grand' en quatrième : l'autre
    arc: function (a, c) { const O = c.P(a[0]), A = c.P(a[1]), B = c.P(a[2]); if (!ligne('segment', O, A) || !ligne('segment', O, B)) return RIEN; const d = geo().cap(O, A), e = geo().ecartAngle(d, geo().cap(O, B)); return { type: 'arc', centre: O, rayon: geo().distance(O, A), depart: d, balayage: a[3] === 'grand' ? e > 0 ? e - 360 : e + 360 : e }; },
    polygone: function (a, c) { const p = a.map(c.P); return p.length > 2 && p.every(function (q) { return q; }) ? { type: 'polygone', points: p } : RIEN; }
  };
  // Marques et textes : dessinés, jamais utilisés dans un calcul.
  I.DECORS = { angle: true, texte: true, cote: true, codage: true, graduations: true };
  I.TYPES = TYPES;

  /* ---------- La figure calculée ---------- */

  const NOMS = /[A-Z][’'\d]*/g;
  // positions : { A: [x, y], M: 0.3 } ; T : tolérances. Le résultat sert à dessiner, à mesurer et à vérifier.
  const calculer = I.calculer = function (objets, positions, T, eleve) {
    const G = geo(), v = {}, g = { objets: v, eleve: eleve || [], depart: true, tolerances: T || G.TOL }, tol = g.tolerances;
    const c = { g: g };
    const paire = function (t) { const l = typeof t === 'string' ? t.match(NOMS) : null; return l && l.length === 2 && l.join('') === t && l.every(function (n) { return objets[n] && (obtenir(n) || {}).type === 'point'; }) ? l : null; };
    c.O = function (x) {
      if (typeof x === 'string') { if (objets[x] && obtenir(x)) return v[x]; const l = paire(x); return l ? ligne('droite', v[l[0]].p, v[l[1]].p) : RIEN; }
      if (estPoint(x)) return pt(x);
      if (!Array.isArray(x)) return x && x.type ? x : RIEN;
      return typeof x[0] === 'string' && TYPES[x[0]] ? c.calc(x) : ligne('droite', c.P(x[0]), c.P(x[1]));
    };
    c.P = function (x) { const o = c.O(x); return o && o.type === 'point' ? o.p : RIEN; };
    c.D = function (x) { const o = c.O(x); return estLigne(o) ? o : RIEN; };
    c.R = function (x) { const o = c.O(x); return estRond(o) ? o : RIEN; };
    c.calc = function (def) { return TYPES[def[0]](arguments_(def), c); };
    const obtenir = function (n) { // un objet peut en citer un autre écrit plus loin
      if (v[n] !== undefined) return v[n];
      const def = objets[n];
      v[n] = RIEN; // arrête une définition qui tournerait en rond
      if (I.DECORS[def[0]]) return RIEN;
      if (!TYPES[def[0]]) throw new Error('Figure dynamique : objet inconnu, ' + def[0] + ' (' + n + ')');
      const pos = positions && positions[n] !== undefined ? positions[n] : undefined;
      v[n] = TYPES[def[0]](arguments_(def), Object.assign({}, c, { pos: pos }));
      return v[n];
    };

    // Tout ce qui suit accepte un nom ('M', 'd'), une paire de points ('AB' ou ['A', 'B']), des coordonnées, ou une construction
    // écrite sur place (['milieu', 'A', 'B']). Un objet absent rend NaN ou faux, jamais une erreur.
    g.objet = c.O;
    g.point = c.P;
    g.existe = function (n) { return !!objets[n] && !!obtenir(n); };
    const bouts = function (x, y) { if (y !== undefined) return [c.P(x), c.P(y)]; const s = c.O(x); return estLigne(s) ? [s.a, s.b] : [RIEN, RIEN]; };
    g.distance = function (x, y) { // deux points, un point et une ligne, ou un segment
      if (y !== undefined) { const p = c.P(x), d = c.O(y); if (p && estLigne(d)) return G.distanceDroite(p, d.a, d.b); }
      const b = bouts(x, y);
      return b[0] && b[1] ? G.distance(b[0], b[1]) : NaN;
    };
    g.angle = function (a, s, b) { const A = c.P(a), S = c.P(s), B = c.P(b); return ligne('segment', S, A) && ligne('segment', S, B) ? G.angle(A, S, B) : NaN; };
    g.angleRentrant = function (a, s, b) { return 360 - g.angle(a, s, b); };
    g.angleDroites = function (x, y) { const d = c.D(x), e = c.D(y); return d && e ? G.angleDroites(d, e) : NaN; };
    g.aire = function () { // polygone : ses sommets, ou son nom ; ou un cercle ; en unités carrées
      const l = [].slice.call(arguments), o = l.length === 1 ? c.O(l[0]) : null;
      if (estRond(o)) return Math.PI * o.rayon * o.rayon;
      const p = o ? o.points : l.map(c.P);
      return p && p.length > 2 && p.every(function (q) { return q; }) ? Math.abs(p.reduce(function (s, q, i) { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2 : NaN;
    };
    g.perimetre = function () { const l = [].slice.call(arguments), o = l.length === 1 ? c.O(l[0]) : null; if (estRond(o)) return 2 * Math.PI * o.rayon; const p = o ? o.points : l.map(c.P); return p && p.every(function (q) { return q; }) ? p.reduce(function (s, q, i) { return s + G.distance(q, p[(i + 1) % p.length]); }, 0) : NaN; };
    const longueur = function (x) { return typeof x === 'number' ? x : Array.isArray(x) && x.length === 2 ? g.distance(x[0], x[1]) : g.distance(x); };
    const ou = function (t, nom) { return t === undefined ? tol[nom] : t; };
    g.egal = function (x, y, t) { return Math.abs(longueur(x) - longueur(y)) <= ou(t, 'longueur'); }; // longueurs : 'AB', ['A', 'B'] ou un nombre d'unités
    const ouverture = function (x) { return Array.isArray(x) ? g.angle(x[0], x[1], x[2]) : x; };
    g.angleEgal = function (x, y, t) { return Math.abs(ouverture(x) - ouverture(y)) <= ou(t, 'angle'); }; // ['A', 'S', 'B'] ou un nombre de degrés
    g.confondus = function (x, y, t) { const p = c.P(x), q = c.P(y); return !!p && !!q && G.distance(p, q) <= ou(t, 'position'); };
    g.estMilieu = function (m, a, b, t) { const p = c.P(m), l = bouts(a, b); return !!p && !!l[0] && !!l[1] && G.distance(p, G.milieu(l[0], l[1])) <= ou(t, 'milieu'); };
    g.sur = function (x, o, t) { const p = c.P(x), s = c.O(o); return !!p && !!s && (estLigne(s) || estRond(s)) && G.distanceObjet(s, p) <= ou(t, 'sur'); };
    g.aligne = function () { // trois points ou plus : tous sur la droite des deux plus éloignés
      const p = [].slice.call(arguments).map(c.P);
      let d = null, m = 0;
      if (p.length < 3 || !p.every(function (q) { return q; })) return false;
      p.forEach(function (a) { p.forEach(function (b) { if (G.distance(a, b) > m) { m = G.distance(a, b); d = [a, b]; } }); });
      return !!d && p.every(function (q) { return G.distanceDroite(q, d[0], d[1]) <= tol.sur; });
    };
    g.parallele = function (x, y, t) { return g.angleDroites(x, y) <= ou(t, 'angle'); };
    g.perpendiculaire = function (x, y, t) { return g.angleDroites(x, y) >= 90 - ou(t, 'angle'); };
    g.memeDroite = function (x, y) { const d = c.D(x), e = c.D(y); return !!d && !!e && G.distance(d.a, d.b) > 0 && [d.a, d.b].every(function (p) { return G.distanceDroite(p, e.a, e.b) <= tol.sur; }) && [e.a, e.b].every(function (p) { return G.distanceDroite(p, d.a, d.b) <= tol.sur; }); };
    g.memeCercle = function (x, y) { const r = c.R(x), s = c.R(y); return !!r && !!s && G.distance(r.centre, s.centre) <= tol.centre && Math.abs(r.rayon - s.rayon) <= tol.rayon; };
    g.dans = function (x) { const p = c.P(x); return !!p && p[0] >= 0 && p[1] >= 0 && p[0] <= I.LARGE && p[1] <= I.HAUTE; };
    // Un objet construit par l'élève remplit-il la condition ? g.unTrace(n => g.parallele(n, 'BC') && g.sur('A', n))
    g.unTrace = function (f) { return g.eleve.some(function (n) { return !!v[n] && f(n); }); };
    lireMesure(g); // g.mesures est posé par l'appelant
    Object.keys(objets).forEach(obtenir); // en dernier : « calcul » peut se servir de tout ce qui précède
    return g;
  };

  // La figure dans la position de la réponse. reponse vide : position de départ. Illisible : position de départ, g.illisible vrai.
  MEP.figureDe = function (description, reponse) {
    const d = lireDescription(description), r = lireReponse(reponse), l = r || lireReponse('');
    const g = calculer(Object.assign({}, d.objets, l.objets), l.positions, null, Object.keys(l.objets));
    g.illisible = !r;
    g.mesures = mesurer(d, g);
    return lireMesure(g);
  };
  const lireMesure = function (g) { g.mesure = function (nom) { const m = g.mesures.filter(function (k) { return k.nom === nom; })[0]; return m ? m.valeur : null; }; return g; };
  // Écrit une position : MEP.ecrireFigure(description, { M: .5, A: [120, 80] }). Un point lié accepte aussi [x, y] : il va au plus près.
  MEP.ecrireFigure = function (description, positions) {
    const d = lireDescription(description), p = Object.assign({}, positions);
    Object.keys(d.objets).forEach(function (n) {
      if (d.objets[n][0] === 'sur' && Array.isArray(p[n])) p[n] = nombre(I.parametre(calculer(d.objets, p).objet(d.objets[n][1]), p[n]), 5);
    });
    return d.mobiles.map(function (n) { return ecrirePosition(n, p[n] === undefined ? positionDepart(d, n) : p[n]); }).join(' ');
  };
  const positionDepart = I.positionDepart = function (d, n) { const o = d.objets[n]; return o[0] === 'sur' ? o[2] === undefined || estOptions(o[2]) ? 0 : o[2] : [o[1], o[2]]; };

  /* ---------- Mesures : une seule fois arrondies, puis exactes ---------- */

  const decimalDe = I.decimal = function (v, rang) { // nombre calculé, nombre exact ou calcul écrit -> décimal exact
    if (v === null || v === undefined || typeof v === 'number' && !isFinite(v)) return null;
    if (typeof v === 'number') return MEP.decimal(Math.round(v * Math.pow(10, rang) + (v < 0 ? -1e-7 : 1e-7)) + 0, rang);
    if (typeof v === 'string') {
      if (/^[-−]?\d+(,\d+)?$/.test(v)) return MEP.nb(v).arrondi(rang);
      if (!MEP.arrondiReel) throw new Error('Figure dynamique : pour calculer « ' + v + ' », ajoute modules: [\'nombres-reels\']');
      return MEP.arrondiReel(v, rang);
    }
    if (v.den !== undefined) { // fraction exacte
      const dix = BigInt('1' + '0'.repeat(rang)), deux = BigInt(2), n = v.num < BigInt(0) ? -v.num : v.num, e = (n * dix * deux + v.den) / (v.den * deux);
      return MEP.decimal(v.num < BigInt(0) ? -e : e, rang);
    }
    return v.arrondi(rang);
  };
  // m : { nom, valeur: g => …, calcul: v => …, unite, arrondi, visible } ; calcul reçoit les mesures précédentes, exactes, par leur nom.
  const mesurer = I.mesurer = function (d, g, connues) {
    const v = Object.assign({}, connues), echelle = d.echelle || 30;
    return (d.mesures || []).map(function (m) {
      const u = m.unite || '', rang = m.arrondi === undefined ? u === '°' ? 0 : u ? 1 : 2 : m.arrondi;
      const trou = Object.keys(v).some(function (k) { return v[k] === null; });
      let r;
      try { r = m.calcul ? m.calcul(v, g) : m.valeur(g); } catch (e) { if (!m.calcul || !trou) throw e; r = null; } // calcul fait à partir d'une mesure qui n'existe pas ici
      if (!m.calcul && typeof r === 'number' && u && u !== '°' && u !== '%') r /= Math.pow(echelle, /²$/.test(u) ? 2 : /³$/.test(u) ? 3 : 1);
      const x = decimalDe(r, rang);
      v[m.nom] = x;
      return { nom: m.nom, valeur: x, visible: m.visible !== false, si: m.si, unite: u, texte: x === null ? '…' : x.texte() + (u ? (u === '°' ? '' : String.fromCharCode(160)) + u : '') };
    });
  };
  I.machine = function (x) { return x === null ? '' : x.texte(0, false).replace('−', '-').replace(',', '.'); };

  /* ---------- Relevés ---------- */

  MEP.lireReleves = function (texte) { // '12|36 ; 15|45' -> [[12, 36], [15, 45]] en nombres exacts
    return texte ? texte.split(' ; ').map(function (l) { return l.split('|').map(function (t) { return MEP.nb(t.replace('.', ',')); }); }) : [];
  };
  MEP.verifierReleves = function (texte, min) { // juste, vide, ou incomplet s'il manque des valeurs différentes
    const l = (texte || '').split(' ; ').filter(function (t) { return t; }).map(function (t) { return t.split('|')[0]; });
    if (!l.length) return 'vide';
    return l.filter(function (t, i) { return l.indexOf(t) === i; }).length < (min || 4) ? 'incomplet' : 'juste';
  };
  // Ce qu'on relèverait dans ces positions : pour solution(). positions : [{ M: .2 }, { M: .4 }] ; ou des réglages : [{ r: '2' }].
  MEP.releverFigure = function (description, positions) {
    const colonnes = description.releves.colonnes;
    return positions.map(function (p) {
      const l = description.grandeurs ? I.mesuresReglage(description, p) : MEP.figureDe(description, MEP.ecrireFigure(description, p)).mesures;
      return colonnes.map(function (n) { return I.machine(l.filter(function (m) { return m.nom === n; })[0].valeur); }).join('|');
    }).join(' ; ');
  };
  // Grandeurs réglables, puis les mesures qui en dépendent ; valeurs : { r: '2.5' }.
  I.mesuresReglage = function (d, valeurs) {
    const v = {}, tete = Object.keys(d.grandeurs).map(function (n) {
      const o = d.grandeurs[n], u = o.unite || '', x = MEP.nb(String(valeurs[n] === undefined ? o.initial === undefined ? o.min : o.initial : valeurs[n]).replace('.', ','));
      v[n] = x;
      return { nom: n, valeur: x, visible: false, unite: u, texte: x.texte() + (u ? (u === '°' ? '' : String.fromCharCode(160)) + u : '') };
    });
    return tete.concat(mesurer(d, null, v));
  };

  /* ---------- Une construction reste-t-elle juste quand on déforme la figure ? ---------- */

  const SERRE = { sur: .02, angle: .02, rayon: .02, centre: .02, longueur: .02, position: .02, milieu: .02 };
  // condition(g) : vrai, faux, ou un code ('absent'…). g.depart : vrai avant toute déformation.
  // vide ; un code de la condition ou faux dès le départ ; deforme : vrai à l'œil seulement ; juste.
  // Une position qui retourne un triangle de points libres est écartée : l'autre point commun de deux cercles y deviendrait le bon.
  const orientations = function (g, noms) {
    const p = noms.map(g.point), r = [];
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) for (let k = j + 1; k < p.length; k++) {
      const a = p[i], b = p[j], c = p[k], v = a && b && c ? (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) : 0;
      r.push(v && Math.abs(v) < 60 ? 0 : Math.sign(v)); // presque alignés : pas de sens
    }
    return r;
  };
  MEP.verifierConstruction = function (depart, reponse, condition) {
    const d = lireDescription(depart), r = lireReponse(reponse);
    if (!r) return 'faux';
    const noms = Object.keys(r.objets), objets = Object.assign({}, d.objets, r.objets);
    if (!noms.length) return 'vide';
    const juger = function (g) { g.mesures = mesurer(d, g); return condition(lireMesure(g)); };
    const g0 = calculer(objets, r.positions, null, noms), v0 = juger(g0);
    if (v0 !== true) return typeof v0 === 'string' ? v0 : 'faux';
    if (juger(calculer(objets, r.positions, SERRE, noms)) !== true) return 'deforme';
    const libres = (d.deformer || (depart.mobiles ? d.mobiles : Object.keys(d.objets))).concat(noms).filter(function (n) { return objets[n][0] === 'point' || objets[n][0] === 'sur'; });
    const alea = MEP.creerAlea(29), hasard = function (a) { return alea.entier(-1000, 1000) * a / 1000; };
    const vus = Object.keys(g0.objets).filter(function (n) { return g0.objets[n]; });
    const reperes = Object.keys(d.objets).filter(function (n) { return d.objets[n][0] === 'point' || d.objets[n][0] === 'sur'; }).concat(libres.filter(function (n) { return !d.objets[n]; })).slice(0, 9), sens = orientations(g0, reperes);
    let bonnes = 0;
    for (let i = 0; i < 100 && bonnes < 8; i++) { // positions de plus en plus proches du départ si la figure n'existe pas partout
      const e = i < 30 ? 1 : i < 55 ? .4 : .1, p = Object.assign({}, r.positions);
      libres.forEach(function (n) {
        const t = p[n] === undefined ? positionDepart({ objets: objets }, n) : p[n], s = objets[n][0] === 'sur' && g0.objet(objets[n][1]);
        if (objets[n][0] === 'sur' && !s) return; // support absent
        p[n] = Array.isArray(t) ? [t[0] + hasard(80 * e), t[1] + hasard(80 * e)] : estRond(s) ? borner(s, t + hasard(60 * e)) : s.type === 'segment' || s.type === 'droite' && t >= 0 && t <= 1 ? Math.max(.06, Math.min(.94, t + hasard(.4 * e))) : borner(s, t + hasard(.4 * e));
      });
      const g = calculer(objets, p, SERRE, noms);
      g.depart = false;
      if (vus.some(function (n) { return !g.objets[n]; })) continue; // un point a disparu : cette position ne dit rien
      if (d.accepte && !d.accepte(g)) continue;
      if (i < 90 && orientations(g, reperes).some(function (v, k) { return sens[k] && v !== sens[k]; })) continue;
      bonnes++;
      if (juger(g) !== true) return 'deforme';
    }
    return bonnes ? 'juste' : 'deforme'; // une figure qui n'existe que dans cette position a été faite à l'œil
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
