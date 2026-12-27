/*
 * exercices/communs/6G2figures.js — droites parallèles et perpendiculaires : figures, codages, lecture des réponses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g2 = MEP.g2 = {};
  const PRES = 1e-6;
  // Chaque codage a une couleur ET un numéro : on ne se fie jamais à la seule couleur.
  g2.TEINTES = [['bleu', '#0b4f9e', '#9cc3ea'], ['rouge', '#a81414', '#f2a6a6'], ['vert', '#1d6b32', '#a5dbb2'], ['orange', '#a35200', '#f7c27a'], ['violet', '#5b2a91', '#cdb4ec']];
  const GRIS = '#5d6b78', NOIR = '#1c2733';

  /* ---------- Calculs. Une droite dessinée : { a, b } (ses deux bouts), avec nom ou points ---------- */

  const dist = g2.dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const vers = function (l) { return [l.b[0] - l.a[0], l.b[1] - l.a[1]]; };
  const sur = g2.sur = function (l, t) { return [l.a[0] + t * (l.b[0] - l.a[0]), l.a[1] + t * (l.b[1] - l.a[1])]; };
  const rang = g2.rang = function (p, l) { const u = vers(l); return ((p[0] - l.a[0]) * u[0] + (p[1] - l.a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); };
  g2.pied = function (p, a, b) { const l = { a: a, b: b }; return sur(l, rang(p, l)); };
  const loin = g2.loin = function (p, l) { return dist(p, sur(l, Math.max(0, Math.min(1, rang(p, l))))); };
  g2.croisement = function (l, m) {
    const u = vers(l), v = vers(m), d = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(d) < PRES * Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])) return null;
    return sur(l, ((m.a[0] - l.a[0]) * v[1] - (m.a[1] - l.a[1]) * v[0]) / d);
  };
  g2.angle = function (l, m) { // angle aigu ou droit entre deux droites, en degrés
    const u = vers(l), v = vers(m);
    return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), Math.abs(u[0] * v[0] + u[1] * v[1])) * 180 / Math.PI;
  };
  g2.paralleles = function (l, m) { return g2.angle(l, m) < 1e-4; };
  g2.perpendiculaires = function (l, m) { return g2.angle(l, m) > 90 - 1e-4; };
  // Paires [i, j] de droites en relation ; pour les perpendiculaires, leur point commun doit être visible.
  g2.relations = function (droites) {
    const r = { par: [], perp: [] };
    droites.forEach(function (l, i) {
      droites.forEach(function (m, j) {
        if (j <= i) return;
        if (g2.paralleles(l, m)) r.par.push([i, j]);
        else if (g2.perpendiculaires(l, m)) {
          const p = g2.croisement(l, m);
          if (loin(p, l) < 1 && loin(p, m) < 1) r.perp.push([i, j]);
        }
      });
    });
    return r;
  };

  /* ---------- Droites semées au hasard ---------- */

  // groupes : [[genre, classe], …] ; genres : seul, par (2 parallèles), perp (2 perpendiculaires),
  //   te (une droite et deux perpendiculaires), equerre (2 perpendiculaires et une parallèle à la première), grille (2 et 2)
  // o : angles (un par classe, en degrés), long, L, H, places (emplacements libres voulus sur chaque droite), points (par droite)
  // Renvoie les droites dans l'ordre des groupes : { a, b, angle, places: [[x, y], …], pts: [[x, y], …] }.
  const MODELES = { seul: [0], par: [0, 0], perp: [0, 90], te: [0, 90, 90], equerre: [0, 90, 0], grille: [0, 0, 90, 90] };
  g2.semer = function (alea, groupes, o) {
    const L = o.L || 640, H = o.H || 430, M = 14, places = o.places || 1, points = o.points || 0;
    for (let tour = 0; tour < 4000; tour++) {
      const long = o.long * (tour < 400 ? 1 : tour < 1200 ? 0.9 : 0.8), l = [];
      let bon = true;
      for (let k = 0; k < groupes.length && bon; k++) {
        bon = false;
        for (let essai = 0; essai < 30 && !bon; essai++) {
          const c = [alea.entier(60, L - 60), alea.entier(60, H - 60)], serre = alea.entier(21, 48);
          const decale = MODELES[groupes[k][0]].map(function (tourne, i, tous) {
            const memes = tous.filter(function (t) { return t === tourne; }).length, rangI = tous.slice(0, i).filter(function (t) { return t === tourne; }).length;
            const angle = (o.angles[groupes[k][1]] + tourne) % 180, a = angle * Math.PI / 180;
            const n = memes > 1 ? (rangI ? serre : -serre) : 0, g = groupes[k][0] === 'seul' ? 0 : alea.entier(-25, 25) / 100 * long;
            const m = [c[0] - Math.sin(a) * n + Math.cos(a) * g, c[1] + Math.cos(a) * n + Math.sin(a) * g], d = [Math.cos(a) * long / 2, Math.sin(a) * long / 2];
            return { a: [m[0] - d[0], m[1] - d[1]], b: [m[0] + d[0], m[1] + d[1]], angle: angle };
          });
          if (!decale.every(function (d) { return [d.a, d.b].every(function (p) { return p[0] > M && p[0] < L - M && p[1] > M && p[1] < H - M; }); })) continue;
          const tous = l.concat(decale);
          if (tous.every(function (d) { return libres(d, tous, places, points); })) { bon = true; decale.forEach(function (d) { l.push(d); }); }
        }
      }
      if (bon) {
        const arrondir = function (p) { return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
        return l.map(function (d) { return { a: d.a, b: d.b, angle: d.angle, places: d.places.map(arrondir), pts: d.pts }; });
      }
    }
    throw new Error('figure introuvable');
  };
  // Cherche sur la droite d des emplacements loin des autres droites et écartés entre eux.
  const T = [0.06, 0.94, 0.14, 0.86, 0.22, 0.78, 0.3, 0.7, 0.38, 0.62, 0.5];
  const libres = function (d, tous, places, points) {
    const pris = [], voulus = places + points, longueur = dist(d.a, d.b);
    T.forEach(function (t) {
      if (pris.length >= voulus) return;
      const p = sur(d, t);
      if (tous.every(function (m) { return m === d || loin(p, m) > 25; }) && pris.every(function (q) { return Math.abs(q - t) * longueur > 40; })) pris.push(t);
    });
    d.places = pris.slice(points).map(function (t) { return sur(d, t); });
    d.pts = pris.slice(0, points).map(function (t) { return sur(d, t); });
    return pris.length === voulus;
  };
  // Un angle par classe de directions, franchement différents « modulo » 90° ou 180°.
  g2.directions = function (alea, combien, modulo, depart) {
    const pas = modulo / combien, jeu = Math.max(0, Math.min(8, Math.floor((pas - 15) / 2))), base = depart === undefined ? alea.entier(8, Math.max(9, Math.floor(pas) - 8)) : depart;
    const l = [];
    for (let i = 0; i < combien; i++) l.push(base + i * pas + (i ? alea.entier(-jeu, jeu) : 0));
    return depart === undefined ? alea.melange(l) : l;
  };

  /* ---------- Figures à points nommés ---------- */

  const P = function (p, a, b) { return g2.pied(p, a, b); };
  const spirale = function () { // deux droites sécantes et une suite de perpendiculaires à l'une puis à l'autre
    const o = [0, 0], a = [11, 0], b = [11, 11 * Math.tan(Math.PI / 6)], p = { 5: o, 8: a, 1: b };
    p[2] = P(a, o, b); p[7] = P(p[2], o, a); p[3] = P(p[7], o, b); p[6] = P(p[3], o, a); p[4] = P(p[6], o, b);
    p[10] = [p[7][0], p[4][1]]; p[9] = [11, p[4][1]]; p[11] = [11, p[2][1]];
    return p;
  };
  const triangle = function () {
    const p = { 1: [0, 0], 3: [14, 0], 5: [5, 12] };
    p[2] = [5, 0]; p[4] = P(p[1], p[3], p[5]); p[6] = P(p[3], p[1], p[5]); p[7] = [5, 3.75];
    return p;
  };
  // points : { rang: [x, y] } ; lignes : les droites dessinées, chacune par la liste de ses points nommés.
  g2.FIGURES = {
    parallelogramme: { points: { 1: [0, 0], 2: [6, 0], 3: [8, 6], 4: [2, 6], 5: [-3, 0], 6: [-1, 6], 7: [9, 9], 8: [1, 3] }, lignes: [[5, 1, 2], [6, 4, 3], [2, 3, 7], [1, 8, 4]] },
    hexagone: { points: { 1: [2, 0], 6: [6, 0], 2: [0, 3], 5: [9, 3], 3: [1, 6], 4: [6, 6] }, lignes: [[1, 6], [2, 5], [3, 4], [1, 2], [2, 3], [4, 5], [5, 6]] },
    milieux: { points: { 1: [0, 0], 3: [16, 0], 5: [4, 16], 2: [8, 0], 4: [10, 8], 6: [2, 8], 9: [12, 16], 8: [18, 8], 7: [11, -4] }, lignes: [[1, 6, 5], [2, 4, 9], [1, 2, 3], [6, 4, 8], [6, 2, 7], [3, 4, 5]] },
    sept: { points: { 1: [0, 0], 2: [6, 0], 3: [8, 5], 5: [2, 5], 6: [4, 2], 4: [8, 8], 7: [-2, 5] }, lignes: [[1, 2], [7, 5, 3], [2, 3], [1, 5], [1, 6], [5, 4]] },
    trapezes: { points: { 2: [0, 0], 7: [5, 0], 3: [1, 3], 6: [8, 3], 4: [4, 6], 5: [9, 6], 1: [2, 6] }, lignes: [[2, 7], [3, 6], [1, 4, 5], [3, 7], [4, 6], [2, 3, 1]] },
    rectangleHauteur: { points: { 2: [0, 0], 1: [-50, 0], 3: [100, 0], 6: [0, 75], 7: [0, 110], 4: [36, 48], 5: [54, 72] }, lignes: [[1, 2, 3], [2, 6, 7], [3, 4, 6], [2, 4, 5]] },
    deuxAnglesDroits: { points: { 1: [0, 0], 2: [3, 0], 6: [7, 0], 4: [0, 4], 7: [0, 6], 3: [5, 4], 8: [-4, 4] }, lignes: [[1, 2, 6], [1, 4, 7], [3, 4, 8], [2, 3]] },
    deuxHauteurs: { points: (function () { const p = triangle(); p[6] = p[7]; delete p[7]; return p; })(), lignes: [[1, 2, 3], [2, 6, 5], [3, 4, 5], [1, 6, 4]] },
    troisHauteurs: { points: triangle(), lignes: [[1, 2, 3], [2, 7, 5], [3, 4, 5], [1, 7, 4], [1, 6, 5], [3, 7, 6]] },
    // Les deux figures à huit points et celle du carré servent au décodage et au codage.
    huit: { points: { 1: [0, 0], 2: [0, 3], 3: [4, 3], 8: [4, 0], 4: [10.5, 3], 7: [6.5, 0], 5: [7.78, 5.04], 6: [9.38, 3.84] }, lignes: [[1, 2], [3, 8], [2, 3, 4], [1, 8, 7], [4, 6, 5], [6, 7], [2, 8], [5, 8]] },
    zigzag: { points: { 8: [0, 0], 1: [0, 4], 6: [4, 0], 3: [3, 3], 4: [7, 3], 5: [10, 0], 2: [1.5, 3], 7: [1.5, -2.5] }, lignes: [[1, 8], [2, 7], [1, 6], [4, 5], [2, 3, 4], [8, 6, 5], [3, 8], [7, 6, 4]] },
    carre: { points: { 1: [0, 0], 2: [4, 0], 4: [4, 4], 6: [0, 4], 3: [6, 2], 7: [4, 1.5], 5: [160 / 73, 352 / 73] }, lignes: [[1, 2], [4, 6], [1, 6], [2, 7, 4], [1, 7], [5, 6], [2, 3], [1, 4], [3, 4], [2, 6], [2, 5]] },
    neuf: { points: { 1: [0, 0], 3: [6, 0], 5: [9, 6], 9: [3, 6], 4: [11, 2], 8: [13, 4], 6: [0, 4], 7: [11, -1], 2: [3, -1.5] }, lignes: [[1, 3], [3, 5], [1, 9], [2, 9], [4, 7], [4, 9], [6, 8], [5, 8]] },
    quatre: { points: { 1: [0, 0], 2: [7, 0], 3: [9, 5], 4: [2, 5] }, lignes: [[1, 2], [3, 4], [1, 4], [2, 3]] },
    rectangle: { points: { 1: [0, 0], 2: [7, 0], 3: [7, 4.5], 4: [0, 4.5] }, lignes: [[1, 2], [3, 4], [1, 4], [2, 3]] },
    treillis: { points: { 1: [0, 0], 5: [4, 0], 2: [9, 0], 8: [1, 3], 9: [5, 3], 6: [10, 3], 4: [2.5, 7.5], 7: [6.5, 7.5], 3: [11.5, 7.5] }, lignes: [[1, 5, 2], [8, 9, 6], [4, 7, 3], [1, 8, 4], [5, 9, 7], [2, 6, 3]] },
    diagonale: { points: { 1: [0, 0], 2: [6, 0], 4: [8, 6], 6: [2, 6], 8: [7, 3], 9: [14 / 3, 2], 5: [20 / 3, 8], 3: [10, 3], 7: [3, 4.5] }, lignes: [[1, 2], [4, 6], [2, 8, 4], [1, 6], [6, 7, 9, 2], [4, 3], [1, 9, 8], [6, 5]] },
    croisillons: { points: { 1: [0, 0], 2: [4, 0], 5: [1, 3], 3: [5, 3], 6: [2, 6], 4: [-3, 3], 8: [-2, 6], 7: [4.5, 7.5], 9: [2.5, 1.5] }, lignes: [[1, 2], [4, 5, 3], [8, 6], [1, 5, 6], [2, 3], [4, 8], [1, 9, 3], [4, 6, 7]] },
    douze: { points: { 1: [0, 0], 3: [8, 0], 5: [10, 6], 7: [2, 6], 2: [4, 0], 4: [9, 3], 6: [6, 6], 8: [1, 3], 9: [2.5, 1.5], 10: [6.5, 1.5], 11: [7.5, 4.5], 12: [3.5, 4.5] },
      lignes: [[1, 2, 3], [7, 6, 5], [9, 10], [12, 11], [3, 4, 5], [1, 8, 7], [10, 11], [9, 12], [1, 9, 11, 5], [2, 10, 4], [8, 12, 6], [3, 10, 12, 7], [2, 9, 8], [4, 11, 6]] },
    onze: { points: { 9: [0, 0], 8: [4, 0], 7: [7, 0], 6: [9.25, 0], 5: [11.5, 0], 2: [5.2, 4], 3: [7.9, 3], 4: [9.925, 2.25], 1: [1.6, 16 / 3], 11: [1.2, 4], 10: [0.675, 2.25] },
      lignes: [[9, 8, 7, 6, 5], [11, 2], [10, 4], [9, 10, 11, 1], [8, 2], [7, 3], [6, 4], [9, 2], [8, 3], [7, 4], [1, 8], [2, 7], [3, 6]] },
    cerfVolant: { points: { 1: [0, 0], 3: [10, 0], 2: [2, 4], 5: [2, -4], 4: [2, 0], 6: P([2, 4], [10, 0], [2, -4]) }, lignes: [[1, 2], [2, 3], [2, 6], [3, 6, 5], [1, 5], [1, 4, 3], [2, 4, 5]] },
    grandTriangle: { points: { 5: [0, 0], 4: [0, 4], 3: [0, 7.5], 6: [3, 0], 1: [10, 0], 2: [3, 4] }, lignes: [[5, 4, 3], [5, 6, 1], [1, 3], [2, 5], [2, 6], [2, 4]] },
    sept2: { points: { 1: [0, 0], 2: [0, 6], 4: [8, 6], 6: [8, 0], 3: [4.5, 6], 7: P([0, 0], [0, 6], [8, 0]), 5: [11, 4] }, lignes: [[1, 2], [1, 6], [2, 3, 4], [4, 6], [6, 5], [2, 7, 6], [1, 7, 3]] },
    spirale: { points: (function () { const p = spirale(); delete p[9]; delete p[10]; delete p[11]; return p; })(), lignes: [[5, 6, 7, 8], [5, 4, 3, 2, 1], [1, 8], [2, 8], [2, 7], [3, 7], [3, 6], [4, 6]] },
    spirale2: { points: spirale(), lignes: [[5, 6, 7, 8], [5, 4, 3, 2, 1], [1, 11, 9, 8], [2, 8], [2, 10, 7], [3, 7], [3, 6], [4, 6], [4, 10, 9], [2, 11]] },
    reseau: { points: { 1: [0, 0], 2: [3, 0], 3: [8, 0], 4: [12, 0], 5: [0, 3], 6: [3, 3], 7: [8, 3], 8: [12, 3], 9: [0, 6], 10: [3, 6], 11: [8, 6], 12: [12, 6], 13: [3, -2], 14: [3, 8], 15: [8, -2], 16: [8, 8] },
      lignes: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 2, 6, 10, 14], [15, 3, 7, 11, 16]] }
  };
  g2.LONGUEUR = 640; g2.HAUTEUR = 430;
  // Position de la figure sur la feuille : { nom, tourne (degrés), miroir }. Renvoie { points: { rang: [x, y] }, droites }.
  g2.placer = function (pose, plus) {
    const f = g2.FIGURES[pose.nom], L = g2.LONGUEUR, H = pose.haut || g2.HAUTEUR, a = pose.tourne * Math.PI / 180, points = {}, noms = Object.keys(f.points);
    noms.forEach(function (n) {
      const p = f.points[n], x = pose.miroir ? -p[0] : p[0];
      points[n] = [x * Math.cos(a) - p[1] * Math.sin(a), x * Math.sin(a) + p[1] * Math.cos(a)];
    });
    const borne = function (k, g) { return g.apply(null, noms.map(function (n) { return points[n][k]; })); };
    const x0 = borne(0, Math.min), x1 = borne(0, Math.max), y0 = borne(1, Math.min), y1 = borne(1, Math.max), marge = 56;
    const e = Math.min((L - 2 * marge) / (x1 - x0), (H - 2 * marge) / (y1 - y0));
    noms.forEach(function (n) { points[n] = [L / 2 + e * (points[n][0] - (x0 + x1) / 2), H / 2 + e * (points[n][1] - (y0 + y1) / 2)]; });
    const droites = f.lignes.concat(plus || []).map(function (l) {
      const u = points[l[0]], v = points[l[l.length - 1]], d = dist(u, v), k = 44 / d;
      return { a: sur({ a: u, b: v }, -k), b: sur({ a: u, b: v }, 1 + k), points: l };
    });
    return { points: points, droites: droites };
  };
  g2.pose = function (alea, nom, tours) { return { nom: nom, tourne: alea.un(tours || [-14, -8, 7, 13]), miroir: alea.entier(0, 1) === 1 }; };

  /* ---------- Noms des droites ---------- */

  // Un nom au hasard : deux points de la droite, dans un ordre quelconque.
  g2.nommer = function (alea, points, lettres) {
    const deux = alea.parmi(2, points);
    return '(' + lettres[deux[0]] + lettres[deux[1]] + ')';
  };
  // noms : une liste par droite, soit ['d1'], soit les lettres de ses points. Renvoie le rang de la droite,
  // -1 pour une écriture juste qui ne désigne aucune droite de la figure, null pour une écriture incorrecte.
  g2.lireDroite = function (texte, noms) {
    const t = texte.replace(/\s/g, ''), d = /^\((d\d)\)$/.exec(t), m = /^\(([A-Z])([A-Z])\)$/.exec(t);
    if (!d && (!m || m[1] === m[2])) return null;
    for (let i = 0; i < noms.length; i++) {
      if (d ? noms[i].indexOf(d[1]) >= 0 : noms[i].indexOf(m[1]) >= 0 && noms[i].indexOf(m[2]) >= 0) return i;
    }
    return -1;
  };
  g2.cle = function (i, j) { return i < j ? i + '-' + j : j + '-' + i; };
  // Texte où (d1) reçoit son indice : liste de textes et de nœuds.
  // Le signe ⟂ est dessiné : il manque dans les polices de certaines tablettes.
  g2.signePerpendiculaire = function () {
    return MEP.html('span', { role: 'img', 'aria-label': 'est perpendiculaire à', style: 'display:inline-block;margin:0 .15em;width:.8em;height:.75em;border-bottom:.11em solid;background:linear-gradient(currentColor,currentColor) center/.11em 100% no-repeat' });
  };
  g2.riche = function (texte) {
    return texte.split(/(d\d|⟂)/).filter(Boolean).reduce(function (l, m) { return l.concat(m === '⟂' ? g2.signePerpendiculaire() : /^d\d$/.test(m) ? [m[0], MEP.html('sub', {}, m[1])] : m); }, []);
  };
  g2.ecrire = function (parent, x, y, texte, attributs) {
    const e = MEP.svg('text', Object.assign({ 'class': 'lettre', x: x, y: y, dy: '.35em' }, attributs), parent, '');
    texte.split(/(d\d)/).filter(Boolean).forEach(function (m) {
      if (!/^d\d$/.test(m)) { e.append(m); return; }
      e.append(m[0]);
      MEP.svg('tspan', { 'font-size': '70%', dy: '.3em' }, e, m[1]);
      MEP.svg('tspan', { dy: '-.21em' }, e, String.fromCharCode(8203));
    });
    return e;
  };

  /* ---------- Dessin ---------- */

  // Place un texte au plus loin des traits et des autres textes. e : { candidats, demi (demi-largeur) }
  const mieux = function (candidats, segments, ronds, L, H, r) {
    let note = -1e9, choix = null;
    candidats.forEach(function (p) {
      if (p[0] < 16 || p[0] > L - 16 || p[1] < 14 || p[1] > H - 14) return;
      const n = Math.min(26, segments.reduce(function (m, s) { return Math.min(m, loin(p, s)); }, 99), ronds.reduce(function (m, q) { return Math.min(m, dist(p, q.p) - q.r - r + 14); }, 99));
      if (n > note + 0.01) { note = n; choix = p; }
    });
    return { p: choix || candidats[0], note: note };
  };
  // droites : [{ a, b, points }], o : { points, lettres, noms (par droite), droits (paires), familles (listes de droites) }
  g2.agencer = function (droites, o) {
    const L = o.L || g2.LONGUEUR, H = o.H || g2.HAUTEUR, ronds = [], r = { lettres: {}, noms: [], pastilles: [], droits: [], note: 99 };
    const garder = function (m, rayon) { ronds.push({ p: m.p, r: rayon }); r.note = Math.min(r.note, m.note); return m.p; };
    Object.keys(o.points || {}).forEach(function (n) { ronds.push({ p: o.points[n], r: 3 }); });
    (o.droits || []).forEach(function (d) { // le petit carré, dans le quart de plan le plus libre
      const l = droites[d[0]], m = droites[d[1]], c = g2.croisement(l, m), u = vers(l), v = vers(m), nu = Math.hypot(u[0], u[1]), nv = Math.hypot(v[0], v[1]), k = 13;
      let note = -1, choix = null;
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
        const x = [c[0] + s[0] * k * u[0] / nu, c[1] + s[0] * k * u[1] / nu], y = [c[0] + s[1] * k * v[0] / nv, c[1] + s[1] * k * v[1] / nv], z = [x[0] + y[0] - c[0], x[1] + y[1] - c[1]];
        if (loin(x, l) > 1 || loin(y, m) > 1) return;
        const n = droites.reduce(function (w, e, i) { return i === d[0] || i === d[1] ? w : Math.min(w, loin([(z[0] + c[0]) / 2, (z[1] + c[1]) / 2], e)); }, 20) - (ronds.some(function (q) { return q.droit && dist(q.p, z) < 16; }) ? 15 : 0);
        if (n > note) { note = n; choix = [x, z, y]; }
      });
      if (choix) { r.droits.push({ paire: d, d: choix }); ronds.push({ p: choix[1], r: 4, droit: true }); }
    });
    // Pastilles et noms de droites : près des bouts.
    droites.forEach(function (l, i) {
      const u = vers(l), n = Math.hypot(u[0], u[1]), c = [], s = [];
      [0, 1, 0.05, 0.95, 0.1, 0.9, 0.16, 0.84, 0.24, 0.76, 0.34, 0.66, 0.45].forEach(function (t) {
        const p = sur(l, t);
        s.push(p);
        [1, -1].forEach(function (w) { [17, 22].forEach(function (d) { c.push([p[0] - w * d * u[1] / n, p[1] + w * d * u[0] / n]); }); });
      });
      const autres = droites.filter(function (m) { return m !== l; });
      if (o.pastilles && o.pastilles(i)) r.pastilles[i] = garder(mieux(s, autres, ronds, L, H, 11), 12);
      if (o.noms) r.noms[i] = garder(mieux(c.map(function (p) { return p; }), droites, ronds, L, H, 16), 18);
    });
    Object.keys(o.points || {}).forEach(function (n) {
      const p = o.points[n], c = [];
      [19, 22, 26].forEach(function (d) { for (let a = 0; a < 360; a += 10) c.push(MEP.polaire ? MEP.polaire(p[0], p[1], d, a) : [p[0] + d * Math.cos(a * Math.PI / 180), p[1] + d * Math.sin(a * Math.PI / 180)]); });
      r.lettres[n] = garder(mieux(c, droites, ronds, L, H, 9), 10);
    });
    return r;
  };
  g2.feuille = function (zone, H, etiquette) {
    return MEP.svg('svg', { viewBox: '0 0 ' + g2.LONGUEUR + ' ' + (H || g2.HAUTEUR), role: 'img', 'aria-label': etiquette }, zone);
  };
  g2.pastille = function (parent, p, numero, famille) {
    MEP.svg('circle', { cx: p[0], cy: p[1], r: 12, fill: '#fff', stroke: g2.TEINTES[famille][1], 'stroke-width': 3 }, parent);
    MEP.svg('text', { x: p[0], y: p[1], dy: '.35em', 'font-size': 16, 'font-weight': 'bold', style: 'fill:' + g2.TEINTES[famille][1] }, parent, String(numero));
  };
  // Figure entière. o : comme agencer, avec familles : [[droites parallèles], …], droits : [[i, j], …], etiquette, H
  g2.dessiner = function (zone, droites, o) {
    const famille = function (i) { for (let k = 0; k < (o.familles || []).length; k++) if (o.familles[k].indexOf(i) >= 0) return k; return -1; };
    const svg = o.svg || g2.feuille(zone, o.H, o.etiquette), fond = MEP.svg('g', {}, svg), a = g2.agencer(droites, Object.assign({ pastilles: function (i) { return famille(i) >= 0; } }, o));
    droites.forEach(function (l, i) {
      const k = famille(i), t = MEP.trait(l.a, l.b, fond);
      t.setAttribute('data-trait', i);
      t.setAttribute('style', 'stroke:' + (k < 0 ? GRIS : g2.TEINTES[k][1]) + ';stroke-width:' + (k < 0 ? 1.8 : 3.4));
    });
    a.droits.forEach(function (d) { g2.carre(fond, d.d); });
    droites.forEach(function (l, i) { if (a.pastilles[i] && famille(i) >= 0) g2.pastille(fond, a.pastilles[i], famille(i) + 1, famille(i)); });
    Object.keys(o.points || {}).forEach(function (n) {
      MEP.svg('circle', { cx: o.points[n][0], cy: o.points[n][1], r: 3.2, fill: NOIR }, fond);
      g2.ecrire(fond, a.lettres[n][0], a.lettres[n][1], o.lettres[n]);
    });
    if (o.noms) droites.forEach(function (l, i) { g2.ecrire(fond, a.noms[i][0], a.noms[i][1], '(' + o.noms[i] + ')', { 'font-size': 20 }); });
    return { svg: svg, fond: fond, agencement: a };
  };
  g2.carre = function (parent, d, couleur) {
    return MEP.svg('path', { d: 'M' + d.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), fill: 'none', stroke: couleur || '#a81414', 'stroke-width': 2.6 }, parent);
  };

  // Figure de droites semées, pour les noms et les codages : { points, droites }, points comptés de 1 à n.
  g2.semis = function (alea, groupes, angles, long, points, haut) {
    const f = { points: {}, droites: [] };
    let n = 0;
    g2.semer(alea, groupes, { angles: angles, long: long, points: points, places: 1, H: haut }).forEach(function (l) {
      f.droites.push({ a: l.a, b: l.b, points: l.pts.map(function (p) { f.points[++n] = p; return n; }) });
    });
    return f;
  };
  // Lettres d'une figure : { rang: 'A', … }
  g2.lettrer = function (alea, f) {
    const cles = Object.keys(f.points), l = alea.lettres(cles.length);
    return cles.reduce(function (o, c, i) { o[c] = l[i]; return o; }, {});
  };
  // Tous les noms possibles de chaque droite, pour lireDroite.
  g2.nomsDe = function (q) { return q.figure.droites.map(function (d, i) { return q.noms ? [q.noms[i]] : d.points.map(function (p) { return q.lettres[p]; }); }); };
  g2.nomDe = function (alea, q, i) { return q.noms ? '(' + q.noms[i] + ')' : g2.nommer(alea, q.figure.droites[i].points, q.lettres); };
  // Des paires de parallèles prises dans des directions toutes différentes.
  g2.pairesParalleles = function (alea, droites, combien) {
    const l = [];
    alea.melange(g2.relations(droites).par).forEach(function (p) {
      if (l.length < combien && l.every(function (r) { return !g2.paralleles(droites[r[0]], droites[p[0]]); })) l.push(p);
    });
    return l;
  };
  g2.pairesPerpendiculaires = function (alea, droites, combien) { return alea.parmi(combien, g2.relations(droites).perp); };

  /* ---------- Droites que l'on touche ---------- */

  // Le doigt choisit la droite la plus proche ; au clavier : tabulation puis espace.
  g2.toucher = function (svg, droites, nommer, choisir) {
    const calque = MEP.svg('g', {}, svg), elements = droites.map(function (l, i) {
      const g = MEP.svg('g', { role: 'button', tabindex: 0, 'data-droite': i, 'aria-label': nommer(i) }, calque);
      MEP.svg('line', { x1: l.a[0], y1: l.a[1], x2: l.b[0], y2: l.b[1], stroke: 'transparent', 'stroke-width': 40, 'pointer-events': 'stroke' }, g);
      g.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); choisir(i); } });
      return g;
    });
    svg.setAttribute('role', 'group');
    svg.style.cursor = 'pointer';
    svg.addEventListener('click', function (e) {
      const m = svg.getScreenCTM(), p = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
      let i = -1, d = 26;
      droites.forEach(function (l, k) { const x = loin(p, l); if (x < d) { d = x; i = k; } });
      if (i >= 0) choisir(i);
    });
    return elements;
  };
  const bouton = g2.bouton = function (contenu, clic, attributs) {
    return MEP.html('button', Object.assign({ type: 'button', 'class': 'touche', 'aria-pressed': 'false', style: 'display:flex;align-items:center;justify-content:center;padding:4px 8px;font-size:17px', clic: clic }, attributs), contenu);
  };
  const echantillon = function (k) { return MEP.html('span', { style: 'margin-right:7px;padding:3px 8px;border:2px solid #1c2733;border-radius:6px;font-size:16px;color:#1c2733;background:' + g2.TEINTES[k][2] }, String(k + 1)); };

  // Colorier des droites. o : { couleurs (nombre), usages (texte par couleur, facultatif), solution, etiquette, droits(couleurs) }
  // Réponse : { l0: '1', l1: '', … }, le numéro de la couleur de chaque droite.
  g2.colorier = function (q, zone, o) {
    const couleurs = q.lignes.map(function () { return ''; }), rangs = [];
    for (let k = 0; k < o.couleurs; k++) rangs.push(k);
    let choisie = 0, bloque = false;
    const boutons = rangs.map(function (k) {
      return bouton([echantillon(k), MEP.html('span', { style: o.usages && o.couleurs > 2 ? 'font-size:14px;line-height:1.15;text-align:left' : '' }, o.usages ? [g2.TEINTES[k][0] + ' :', MEP.html('br', {}), o.usages[k]] : g2.TEINTES[k][0])], function () { if (!bloque) { choisie = k; afficher(); } }, { 'data-couleur': k + 1 });
    });
    const gomme = bouton('Tout effacer', function () { if (!bloque) { couleurs.forEach(function (c, i) { couleurs[i] = ''; }); afficher(); } }, { 'data-effacer': 1 });
    gomme.removeAttribute('aria-pressed');
    zone.append(MEP.html('div', { role: 'group', 'aria-label': 'Couleurs', style: 'display:grid;grid-template-columns:repeat(' + (o.couleurs + 1) + ',1fr);grid-gap:6px;padding:4px' }, boutons.concat(gomme)));
    const svg = g2.feuille(zone, 0, o.etiquette), dessin = MEP.svg('g', {}, svg);
    const nom = function (i) { return 'Droite numéro ' + (i + 1) + ', ' + (couleurs[i] ? 'couleur ' + couleurs[i] : 'sans couleur'); };
    const elements = g2.toucher(svg, q.lignes, nom, function (i) {
      if (bloque) return;
      couleurs[i] = couleurs[i] === String(choisie + 1) ? '' : String(choisie + 1);
      afficher();
    });
    let corrige = false;
    const afficher = function () {
      boutons.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === choisie && !bloque)); });
      MEP.vider(dessin);
      q.lignes.forEach(function (l, i) {
        const c = couleurs[i], t = MEP.trait(l.a, l.b, dessin);
        t.setAttribute('style', c ? 'stroke:' + g2.TEINTES[c - 1][1] + ';stroke-width:5.5' : 'stroke:' + GRIS + ';stroke-width:2.6');
        elements[i].setAttribute('aria-label', nom(i));
      });
      if (corrige && o.droits) g2.agencer(q.lignes, { droits: o.droits(couleurs) }).droits.forEach(function (d) { g2.carre(dessin, d.d, NOIR); });
      q.lignes.forEach(function (l, i) { if (couleurs[i]) g2.pastille(dessin, l.places[0], couleurs[i], couleurs[i] - 1); });
    };
    afficher();
    return {
      lire: function () { return couleurs.reduce(function (r, c, i) { r['l' + i] = c; return r; }, {}); },
      corriger: function () { const s = o.solution; couleurs.forEach(function (c, i) { couleurs[i] = s['l' + i]; }); corrige = true; afficher(); },
      bloquer: function () { bloque = true; afficher(); }
    };
  };

  // Coder une figure : on touche deux droites, leur codage apparaît. o : { droites, points, lettres, noms, outils: ['par', 'perp'], solution, etiquette, H }
  // Réponse : { par: '0-3 1-4', perp: '0-2' } (seulement les outils présents), paires de rangs, triées.
  const OUTILS = { par: 'Coder deux parallèles', perp: 'Coder deux perpendiculaires' };
  g2.trier = function (paires) { return paires.slice().sort().join(' '); };
  g2.lirePaires = function (texte) { return texte ? texte.split(' ').map(function (t) { return t.split('-').map(Number); }) : []; };
  g2.coder = function (zone, o) {
    const paires = { par: [], perp: [] };
    let outil = o.outils[0], premiere = -1, bloque = false;
    const boutons = o.outils.map(function (n) { return bouton(OUTILS[n], function () { if (!bloque) { outil = n; premiere = -1; dire(); afficher(); } }, { 'data-outil': n }); });
    const annuler = bouton('Tout effacer', function () { if (!bloque) { paires.par = []; paires.perp = []; premiere = -1; dire(); afficher(); } }, { 'data-effacer': 1 });
    annuler.removeAttribute('aria-pressed');
    const etat = MEP.html('p', { 'class': 'mode', role: 'status', style: 'margin:4px 8px;min-height:1.35em' }, '');
    zone.append(MEP.html('div', { role: 'group', 'aria-label': 'Codages', style: 'display:grid;grid-template-columns:repeat(' + (o.outils.length + 1) + ',1fr);grid-gap:6px;padding:4px' }, boutons.concat(annuler)), etat);
    const svg = g2.feuille(zone, o.H, o.etiquette), dessin = MEP.svg('g', {}, svg);
    const nomDroite = function (i) { return o.noms ? '(' + o.noms[i] + ')' : '(' + o.lettres[o.droites[i].points[0]] + o.lettres[o.droites[i].points[o.droites[i].points.length - 1]] + ')'; };
    const dire = function (texte) {
      MEP.vider(etat);
      etat.append.apply(etat, g2.riche(texte || (bloque ? '' : premiere < 0 ? 'Touche une première droite.' : 'Droite ' + nomDroite(premiere) + ' choisie. Touche la seconde.')));
    };
    // Des paires qui ont une droite commune forment une seule famille de parallèles.
    const familles = function () {
      const f = [];
      paires.par.forEach(function (c) {
        const p = c.split('-').map(Number), touche = f.filter(function (x) { return x.indexOf(p[0]) >= 0 || x.indexOf(p[1]) >= 0; });
        if (!touche.length) { f.push(p); return; }
        touche.slice(1).forEach(function (x) { x.forEach(function (i) { touche[0].push(i); }); f.splice(f.indexOf(x), 1); });
        p.forEach(function (i) { if (touche[0].indexOf(i) < 0) touche[0].push(i); });
      });
      return f;
    };
    const elements = g2.toucher(svg, o.droites, function (i) { return 'Droite ' + nomDroite(i); }, function (i) {
      if (bloque) return;
      let texte = '';
      if (premiere < 0) premiere = i;
      else if (premiere === i) premiere = -1;
      else {
        const c = g2.cle(premiere, i), l = paires[outil], k = l.indexOf(c), croix = g2.croisement(o.droites[premiere], o.droites[i]);
        if (k >= 0) l.splice(k, 1);
        else if (outil === 'perp' && (!croix || loin(croix, o.droites[premiere]) > 1 || loin(croix, o.droites[i]) > 1)) texte = 'Ces deux droites ne se coupent pas sur la figure : impossible de coder un angle droit.';
        else if (outil === 'par' && l.length >= 5) texte = 'Efface d’abord un codage : touche encore ses deux droites.';
        else l.push(c);
        premiere = -1;
      }
      dire(texte);
      afficher();
    });
    const afficher = function () {
      boutons.forEach(function (b, k) { b.setAttribute('aria-pressed', String(o.outils[k] === outil && !bloque)); });
      MEP.vider(dessin);
      if (premiere >= 0) { const l = o.droites[premiere]; MEP.trait(l.a, l.b, dessin).setAttribute('style', 'stroke:#f3b84b;stroke-width:13'); }
      const f = familles();
      g2.dessiner(null, o.droites, { svg: dessin, points: o.points, lettres: o.lettres, noms: o.noms, H: o.H, familles: f, droits: paires.perp.map(function (c) { return c.split('-').map(Number); }), pastilles: function (i) { return true; } });
      elements.forEach(function (e, i) { e.setAttribute('aria-label', 'Droite ' + nomDroite(i) + (i === premiere ? ', choisie' : '')); });
      svg.setAttribute('data-codes', JSON.stringify(lire()));
    };
    const lire = function () { return o.outils.reduce(function (r, n) { r[n] = g2.trier(paires[n]); return r; }, {}); };
    dire();
    afficher();
    return {
      lire: lire,
      corriger: function () { o.outils.forEach(function (n) { paires[n] = o.solution[n] ? o.solution[n].split(' ') : []; }); premiere = -1; dire(); afficher(); },
      bloquer: function () { bloque = true; premiere = -1; dire(); afficher(); }
    };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
