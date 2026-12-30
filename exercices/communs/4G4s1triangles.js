/*
 * exercices/communs/4G4s1triangles.js — vocabulaire du triangle rectangle, figures à plusieurs triangles rectangles
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g44 = MEP.g44 || {};

  G.MODULES = ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'];

  /* ---------- Un seul triangle ---------- */

  // q : l (trois lettres), droit et sommet (rangs du sommet de l'angle droit et de l'angle étudié), points, hyp (on cherche l'hypoténuse).
  G.tirer = function (numero, alea, dernier) { // dernier : l'angle étudié est le dernier des deux angles aigus
    const droit = numero % 3, aigus = [0, 1, 2].filter(function (i) { return i !== droit; });
    return { l: MEP.g3.lettres(alea, 3, 3), droit: droit, sommet: aigus[dernier ? 1 : 0], points: MEP.g41.triangleRectangle(alea, droit) };
  };
  G.vocabulaire = function (numero, alea) { const n = numero % 4, q = G.tirer(numero, alea, n === 1); q.hyp = n === 2; return q; };
  G.triangle = function (q) { return q.l.join(''); };
  G.autre = function (q) { return 3 - q.droit - q.sommet; };
  G.adjacent = function (q) { return q.l[q.sommet] + q.l[q.droit]; };
  G.hypotenuse = function (q) { return q.l[q.sommet] + q.l[G.autre(q)]; };
  G.oppose = function (q) { return q.l[q.droit] + q.l[G.autre(q)]; };
  G.nomAngle = function (q) { return q.l.filter(function (n, i) { return i !== q.sommet; }).join(q.l[q.sommet]); };
  G.figure = function (q) {
    const l = q.l, angles = {};
    [0, 1, 2].forEach(function (i) { if (i !== q.droit) angles[MEP.g41.angle(l, i)] = { rayon: 34 }; });
    return { points: MEP.g41.nommer(l, q.points), polygones: [l.join('')], droits: [MEP.g41.angle(l, q.droit)], angles: angles };
  };
  G.titre = function (q) { return 'Triangle ' + G.triangle(q) + ' rectangle en ' + q.l[q.droit]; };
  G.dessiner = function (zone, q, cote) { // cote : segment à montrer en trait épais
    const svg = MEP.g3.feuille(zone, [0, 0, 720, 400], G.titre(q)), f = G.figure(q);
    MEP.g3.dessiner(svg, f);
    if (cote) { const a = f.points[cote[0]], b = f.points[cote[1]]; MEP.svg('line', { 'class': 'marque', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, MEP.svg('g', { 'class': 'reponse-svg corrige' }, svg)); }
  };

  G.cherche = function (q) { return q.hyp ? G.hypotenuse(q) : G.adjacent(q); };
  // r : '[AB]'
  G.jugerCote = function (q, r) {
    const c = MEP.g3.jugerNom([G.cherche(q)], r);
    if (c !== 'faux') return c;
    const s = r.slice(1, 3), meme = MEP.g3.memesLettres;
    return s.split('').some(function (n) { return q.l.indexOf(n) < 0; }) ? 'faux' : q.hyp ? 'droit' : meme(s, G.hypotenuse(q)) ? 'hyp' : 'oppose';
  };
  G.remarques = { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite : pense aux crochets !', double: 'Tu as écrit deux fois le même point !' };
  G.messages = { hyp: 'Faux ! C’est l’hypoténuse, pas le côté adjacent.', droit: 'Faux ! C’est un côté de l’angle droit.', oppose: 'Faux ! Ce côté n’est pas un côté de l’angle étudié.', faux: 'Faux !' };
  // « l’hypoténuse » ou « le côté adjacent à l’angle ABC » : morceaux de phrase
  G.demande = function (q, avant, apres) {
    return MEP.html('p', { 'class': 'phrase' }, q.hyp ? [avant + 'l’hypoténuse' + apres] : [avant + 'le côté adjacent à l’angle ', MEP.chapeau(G.nomAngle(q)), apres]);
  };
  G.expliquer = function (q) {
    const s = q.l[q.droit], h = '[' + G.hypotenuse(q) + ']', debut = 'L’angle droit a pour sommet ' + s + ' : l’hypoténuse est le côté opposé, ' + h + '.';
    return q.hyp ? debut : MEP.html('span', {}, [debut + ' Les côtés de l’angle ', MEP.chapeau(G.nomAngle(q)), ' sont ' + h + ' et [' + G.adjacent(q) + '] : le côté adjacent est donc [' + G.adjacent(q) + '].']);
  };

  /* ---------- Figures à plusieurs triangles ---------- */

  const sur = function (a, b, p) { // point du cercle de diamètre [ab], du côté de p
    const m = MEP.g3.milieu(a, b), r = MEP.g3.distance(a, b) / 2, d = MEP.g3.distance(m, p);
    return [m[0] + (p[0] - m[0]) / d * r, m[1] + (p[1] - m[1]) / d * r];
  };
  const pied = function (p, a, b) { // projeté de p sur (ab)
    const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]);
    return [a[0] + t * u[0], a[1] + t * u[1]];
  };
  const perp = function (s, a, p) { return pied(p, s, [s[0] - (a[1] - s[1]), s[1] + (a[0] - s[0])]); }; // projeté de p sur la perpendiculaire à (sa) en s
  // Points numérotés comme dans les programmes d'origine (lettre1, lettre2…) ; triangles rectangles : '314', angle droit au milieu.
  const SCENES = {
    deux: function () { const a = [225, 188], c = [40, 72]; return { p: { 1: a, 2: sur(a, c, [20, 141]), 3: c, 4: sur(a, c, [126, 22]) }, s: ['13', '14', '43', '32', '21'], d: ['143', '123'] }; },
    hauteur: function () { const a = [93, 10], b = [243, 57], d = [26, 182]; return { p: { 1: a, 2: b, 3: pied(a, b, d), 4: d }, s: ['12', '14', '13', '43', '32'], d: ['132'] }; },
    cercle: function () { return Object.assign(SCENES.deux(), { rond: '13' }); },
    escalier: function () { const a = [248, 192], b = [248, 26], c = [149, 26], d = perp(c, a, [63, 76]); return { p: { 1: a, 2: b, 3: c, 4: d, 5: perp(d, a, [23, 161]) }, s: ['12', '23', '34', '45', '51', '13', '14'], d: ['123', '134', '145'] }; },
    rectangle: function () { const d = [26, 182], b = [243, 57], a = sur(b, d, [93, 10]); return { p: { 1: a, 2: b, 3: pied(a, b, d), 4: d }, s: ['12', '14', '13', '43', '32'], d: ['214', '132'] }; },
    voile: function () { const a = [234, 104], c = [20, 104]; return { p: { 1: a, 2: sur(a, c, [38, 174]), 3: c, 4: [20, 2] }, s: ['13', '34', '41', '32', '21'], d: ['134', '123'] }; },
    fanion: function () { const a = [242, 26], b = [27, 26], c = [27, 117]; return { p: { 1: a, 2: b, 3: c, 4: perp(c, a, [63, 194]) }, s: ['12', '23', '31', '34', '41'], d: ['123', '134'] }; },
    diametre: function () { const a = [231, 133], d = [26, 104]; return { p: { 1: a, 2: sur(a, d, [93, 18]), 3: sur(a, d, [190, 199]), 4: d }, s: ['14', '12', '24', '13', '34'], d: ['124', '134'], rond: '14' }; },
    toit: function () { const a = [157, 39], c = [25, 159], d = [326, 211]; return { p: { 1: a, 2: pied(a, c, d), 3: c, 4: d }, s: ['13', '14', '12', '32', '24'], d: ['123'] }; },
    cerf: function () { return { p: { 1: [170, 37], 2: [90, 124], 3: [170, 201], 4: [346, 124], 5: [170, 124] }, s: ['12', '23', '34', '41', '15', '53', '25', '54'], d: ['154'] }; }
  };
  // Place du nom d'un point : au milieu du plus grand secteur libre autour de lui.
  G.placeNom = function (P, segments, n, droits, ecart) {
    const caps = segments.filter(function (s) { return s.indexOf(n) >= 0; }).map(function (s) { return MEP.direction(P[n], P[s.replace(n, '')]); });
    (droits || []).forEach(function (d) { if (d[1] === n) { const a = MEP.direction(P[n], P[d[0]]), e = ((MEP.direction(P[n], P[d[2]]) - a + 540) % 360 + 360) % 360 - 180; caps.push(a + e / 2); } });
    if (!caps.length) return [0, -ecart];
    const t = caps.map(function (c) { return (c % 360 + 360) % 360; }).sort(function (a, b) { return a - b; });
    let mieux = 0, cap = 0;
    t.forEach(function (c, i) { const l = (i + 1 < t.length ? t[i + 1] : t[0] + 360) - c; if (l > mieux + 0.01) { mieux = l; cap = c + l / 2; } });
    const v = MEP.polaire(0, 0, ecart, cap);
    return [Math.round(v[0]), Math.round(v[1])];
  };
  // f : points, segments, droits, ronds [[centre, rayon]], et les autres champs de MEP.g3.dessiner ; les noms évitent les traits.
  G.tracer = function (svg, f) {
    const lettres = {};
    Object.keys(f.points).forEach(function (n) { lettres[n] = f.lettres && f.lettres[n] !== undefined ? f.lettres[n] : G.placeNom(f.points, f.segments, n, f.droits, 21); });
    (f.ronds || []).forEach(function (r) { MEP.svg('circle', { 'class': 'trait', cx: r[0][0].toFixed(1), cy: r[0][1].toFixed(1), r: r[1].toFixed(1), fill: 'none' }, svg); });
    MEP.g3.dessiner(svg, Object.assign({}, f, { lettres: lettres }));
  };
  // l : lettres, dans l'ordre des numéros. Renvoie { points, segments, droits, ronds }.
  G.scene = function (nom, l) {
    const s = SCENES[nom](), n = Object.keys(s.p), dire = function (t) { return t.split('').map(function (c) { return l[c - 1]; }).join(''); };
    let pts = n.map(function (k) { return s.p[k]; }), cadre = [90, 45, 540, 310];
    if (s.rond) { const m = MEP.g3.milieu(s.p[s.rond[0]], s.p[s.rond[1]]), r = MEP.g3.distance(m, s.p[s.rond[0]]); pts = pts.concat([[m[0] - r, m[1] - r], [m[0] + r, m[1] + r]]); cadre = [60, 40, 600, 320]; }
    pts = MEP.g3.cadrer(pts, cadre);
    const P = {};
    n.forEach(function (k, i) { P[l[k - 1]] = pts[i]; });
    const f = { points: P, segments: s.s.map(dire), droits: s.d.map(dire) };
    if (s.rond) { const a = P[dire(s.rond)[0]], b = P[dire(s.rond)[1]]; f.ronds = [[MEP.g3.milieu(a, b), MEP.g3.distance(a, b) / 2]]; }
    return f;
  };
  G.dessinerScene = function (zone, nom, l) { const svg = MEP.g3.feuille(zone, [0, 0, 720, 400], 'Figure à plusieurs triangles rectangles'); G.tracer(svg, G.scene(nom, l)); return svg; };

  /* ---------- Écrire un cosinus ---------- */

  G.rapport = function (angle, champ, noms) { return MEP.formule('cos(ang(' + angle + ')) = ' + (noms || '{num}/{den}'), champ); };
  // Une longueur s'écrit avec deux lettres différentes, sans crochets : '', ou une remarque.
  G.ecritureLongueur = function (t) { return /^[A-Z]{2}$/.test(t) ? t[0] === t[1] ? 'double' : '' : /^\[[A-Z]{0,2}\]?$|^[A-Z]{1,2}\]$/.test(t) ? 'crochets' : 'ecriture'; };
  // l : [[réponse, attendu], …] ; renvoie 'juste', 'inverse' (tous les quotients sont à l'envers) ou 'faux'.
  G.jugerRapport = function (num, den, adjacent, hypotenuse) {
    const m = MEP.g3.memesLettres;
    return m(num, adjacent) && m(den, hypotenuse) ? 'juste' : m(num, hypotenuse) && m(den, adjacent) ? 'inverse' : 'faux';
  };
  G.remarquesCos = { vide: 'Il faut saisir les réponses !', incomplet: 'Il faut saisir toutes les réponses !', ecriture: 'Ta réponse est mal écrite !', double: 'Tu as écrit deux fois le même point !', crochets: 'Dans un quotient, on écrit des longueurs : sans crochets !' };
  G.INVERSE = 'Faux ! Ton quotient est à l’envers.';
  G.aideCosinus = function (zone) {
    G.schema(zone);
    zone.append(texte('Dans un triangle rectangle, le cosinus d’un angle aigu est égal au quotient de la longueur du côté adjacent à cet angle par la longueur de l’hypoténuse.'),
      texte('Exemple : le triangle KLM est rectangle en L. L’hypoténuse est [KM] ; le côté adjacent à l’angle ^LMK^ est [ML].'), MEP.html('p', {}, ['Donc ', G.rapport('LMK', null, 'ML/KM'), '.']));
  };

  /* ---------- Aides ---------- */

  const texte = G.texte = function (t) { return MEP.g3.phrase(t); };
  // Triangle KLM rectangle en L, l'angle LMK marqué ; gras : 'KM' ou 'LM'
  G.schema = function (zone, gras, legende) {
    const P = { K: [70, 30], L: [70, 150], M: [320, 150] }, svg = MEP.g3.feuille(zone, [0, 0, 460, 190], 'Triangle KLM rectangle en L', 'schema');
    MEP.g3.dessiner(svg, { points: P, polygones: ['KLM'], droits: ['KLM'], angles: { LMK: { rayon: 40 } } });
    if (gras) { MEP.svg('line', { 'class': 'marque', x1: P[gras[0]][0], y1: P[gras[0]][1], x2: P[gras[1]][0], y2: P[gras[1]][1] }, svg); MEP.g3.ecrire(gras === 'KM' ? [265, 75] : [195, 172], legende, svg); }
  };
  G.aideHypotenuse = function (zone) {
    G.schema(zone, 'KM', 'hypoténuse');
    zone.append(texte('KLM est un triangle rectangle en L. L’hypoténuse est le côté opposé à l’angle droit : c’est [KM], le seul côté qui ne contient pas L. C’est aussi le plus long des trois côtés.'));
  };
  G.aideAdjacent = function (zone) {
    G.schema(zone, 'LM', 'côté adjacent');
    zone.append(texte('L’angle ^LMK^ a deux côtés portés par [MK] et [ML]. [MK] est l’hypoténuse ; l’autre, [ML], est le côté adjacent à l’angle ^LMK^.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
