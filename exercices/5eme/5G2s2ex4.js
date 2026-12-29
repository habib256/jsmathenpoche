/*
 * 5G2s2ex4.js — « Somme des angles (cas complexes) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const rad = function (d) { return d * Math.PI / 180; };
  // Une figure par type. A, B, C, D (E) : rangs 0 à 4 des lettres. points(x) : figure à l'échelle.
  const chute = function (P, a, b) { const t = ((P[0] - a[0]) * (b[0] - a[0]) + (P[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  const triangle = function (a, c) { // angles en A et en C, [AC] horizontal ; B au-dessus
    const ab = Math.sin(rad(c)) / Math.sin(rad(a + c));
    return { A: [0, 0], C: [1, 0], B: [ab * Math.cos(rad(a)), -ab * Math.sin(rad(a))] };
  };
  const surAC = function (P, abd) { // D sur [AC] tel que l'angle ABD mesure abd degrés
    const g = Math.atan2(-P.B[1], P.B[0]) * 180 / Math.PI, cap = 180 - g - abd; // direction de (BD), depuis B
    P.D = [P.B[0] + -P.B[1] / Math.tan(rad(cap)), 0];
    return P;
  };
  // Quadrilatère ABCD convexe, dont aucun côté n'est trop court : sans ce contrôle, deux côtés pourraient se croiser.
  const convexe = function (P) {
    const l = [P.A, P.B, P.C, P.D];
    return l.every(function (p, i) { const s = l[(i + 1) % 4], t = l[(i + 2) % 4], u = [s[0] - p[0], s[1] - p[1]], v = [t[0] - s[0], t[1] - s[1]]; return Math.sqrt(u[0] * u[0] + u[1] * u[1]) >= 0.35 && u[0] * v[1] - u[1] * v[0] < 0; });
  };
  const EQUILATERAL = [ // angle donné, angle cherché, somme des deux avec 60°
    { donne: 'ABD', cherche: 'ADB', tri: 'ABD', en: 'A', x: [30, 50], abd: function (x) { return x; } },
    { donne: 'ADB', cherche: 'ABD', tri: 'ABD', en: 'A', x: [70, 100], abd: function (x) { return 120 - x; } },
    { donne: 'CBD', cherche: 'BDC', tri: 'BCD', en: 'C', x: [15, 39], abd: function (x) { return 60 - x; } },
    { donne: 'BDC', cherche: 'CBD', tri: 'BCD', en: 'C', x: [95, 105], abd: function (x) { return x - 60; } }
  ];
  const TYPES = [
    { // triangle équilatéral
      tirer: function (alea) { const v = alea.entier(0, 3); return { v: v, x: alea.entier(EQUILATERAL[v].x[0], EQUILATERAL[v].x[1]) }; },
      points: function (q) { return surAC(triangle(60, 60), EQUILATERAL[q.v].abd(q.x)); },
      trace: { polygones: ['ABC'], segments: ['BD'], marques: { AB: 1, BC: 1 } },
      donnes: function (q) { return [[EQUILATERAL[q.v].donne, q.x]]; }, cherche: function (q) { return [EQUILATERAL[q.v].cherche, 120 - q.x]; },
      texte: 'ABC est un triangle équilatéral. Le point D est sur le côté [AC].',
      indice: 'Combien mesure chacun des angles d’un triangle équilatéral ?',
      dit: function (q) { const e = EQUILATERAL[q.v]; return 'ABC est équilatéral : l’angle de sommet ' + e.en + ' mesure 60°. Dans le triangle ' + e.tri + ' : 60 + ' + q.x + ' = ' + (60 + q.x) + ' et 180 − ' + (60 + q.x) + ' = ' + (120 - q.x) + '.'; }
    },
    { // deux triangles rectangles qui ont l'angle A en commun
      tirer: function (alea) { return { x: alea.entier(20, 49) }; },
      points: function (q) {
        const a = 90 - q.x, A = [0, 0], C = [1, 0], D = [0.9 * Math.cos(rad(a)), -0.9 * Math.sin(rad(a))];
        return { A: A, B: chute(C, A, D), C: C, D: D, E: chute(D, A, C) };
      },
      trace: { segments: ['AC', 'AD', 'BC', 'DE'], droits: ['ABC', 'DEC'] },
      donnes: function (q) { return [['ADE', q.x]]; }, cherche: function (q) { return ['ACB', q.x]; },
      texte: 'B est sur [AD] et E est sur [AC]. Les triangles ABC et ADE sont rectangles, en B et en E.',
      indice: 'Dans un triangle rectangle, combien mesurent ensemble les deux angles qui ne sont pas droits ?',
      dit: function (q) { const a = 90 - q.x; return 'Dans le triangle ADE, rectangle en E : ^DAE^ mesure 90° − ' + q.x + '° = ' + a + '°. C’est aussi l’angle de sommet A du triangle ABC, rectangle en B : ^ACB^ mesure 90° − ' + a + '° = ' + q.x + '°.'; }
    },
    { // (BD) bissectrice, deux angles donnés
      tirer: function (alea) { return { x: alea.entier(40, 59) }; },
      points: function (q) { return surAC(triangle(q.x, 80 - q.x), 50); },
      trace: { polygones: ['ABC'], segments: ['BD'], egaux: ['ABD', 'DBC'] },
      donnes: function (q) { return [['BAD', q.x], ['ADB', 130 - q.x]]; }, cherche: function (q) { return ['BCD', 80 - q.x]; },
      texte: 'D est sur [AC] et la droite (BD) est la bissectrice de l’angle ^ABC^.',
      indice: 'Commence par calculer la mesure de l’angle ^ABD^.',
      dit: function (q) { return 'Dans le triangle ABD : ^ABD^ mesure 180° − (' + q.x + '° + ' + (130 - q.x) + '°) = 50°. (BD) est la bissectrice : ^ABC^ mesure 2 × 50° = 100°. Dans le triangle ABC : ^BCD^ mesure 180° − (' + q.x + '° + 100°) = ' + (80 - q.x) + '°.'; }
    },
    { // (BD) bissectrice, BC = BD
      tirer: function (alea) { return { x: 2 * alea.entier(8, 14) }; },
      points: function (q) { return surAC(triangle(90 - 3 * q.x / 2, 90 - q.x / 2), q.x); },
      trace: { polygones: ['ABC'], segments: ['BD'], egaux: ['ABD', 'DBC'], marques: { BC: 2, BD: 2 } },
      donnes: function (q) { return [['CBD', q.x]]; }, cherche: function (q) { return ['BAC', 90 - 3 * q.x / 2]; },
      texte: 'D est sur [AC], la droite (BD) est la bissectrice de l’angle ^ABC^, et BC' + String.fromCharCode(160) + '=' + String.fromCharCode(160) + 'BD.',
      indice: 'Commence par calculer la mesure de l’angle ^BCD^.',
      dit: function (q) { const x = q.x, c = 90 - x / 2; return 'Le triangle BCD est isocèle en B : ^BCD^ mesure (180° − ' + x + '°) ÷ 2 = ' + c + '°. (BD) est la bissectrice : ^ABC^ mesure 2 × ' + x + '° = ' + 2 * x + '°. Dans le triangle ABC : ^BAC^ mesure 180° − (' + c + '° + ' + 2 * x + '°) = ' + (90 - 3 * x / 2) + '°.'; }
    },
    { // quadrilatère
      tirer: function (alea) {
        for (;;) { const a = alea.entier(60, 115), b = alea.entier(60, 115), c = alea.entier(60, 115), d = 360 - a - b - c; if (d >= 60 && d <= 120 && [a, b, c, d].indexOf(90) < 0 && a + b >= 165 && a + b <= 195) { const q = { x: a, y: b, z: c }; if (convexe(TYPES[4].points(q))) return q; } }
      },
      points: function (q) { // A, B, C, D dans l'ordre du contour ; [AB] en bas, AD = 0,62
        const D = [0.62 * Math.cos(rad(q.x)), -0.62 * Math.sin(rad(q.x))], d = 360 - q.x - q.y - q.z, cap = -q.x + 180 - d; // direction de (DC) : angle d en D
        const u = [Math.cos(rad(cap)), Math.sin(rad(cap))], v = [-Math.cos(rad(q.y)), -Math.sin(rad(q.y))], n = u[0] * v[1] - u[1] * v[0], t = ((1 - D[0]) * v[1] - (0 - D[1]) * v[0]) / n;
        return { A: [0, 0], B: [1, 0], C: [D[0] + t * u[0], D[1] + t * u[1]], D: D };
      },
      trace: { polygones: ['ABCD'] },
      donnes: function () { return []; }, cherche: function () { return ['', 360]; }, // on demande la somme : aucun angle n'est écrit sur la figure
      question: 'La somme des mesures des angles d’un quadrilatère non croisé est :',
      indice: 'Trace une diagonale dans ta tête : elle partage le quadrilatère en deux triangles. Pense à la somme des angles de chacun des deux triangles.',
      dit: function () { return 'La diagonale [AC] partage ABCD en deux triangles. Dans chacun, la somme des mesures des angles est égale à 180°. La somme des mesures des quatre angles du quadrilatère est donc égale à 2 × 180° = 360°.'; }
    }
  ];
  const nommer = function (q, t) { return t.replace(/(^|[^A-Za-zÀ-ÿ])([A-E]{1,4})(?![A-Za-zÀ-ÿ’])/g, function (m, avant, n) { return avant + n.replace(/[A-E]/g, function (c) { return q.lettres['ABCDE'.indexOf(c)]; }); }); };
  const dessiner = function (q, zone, tout) {
    const t = TYPES[q.type], base = t.points(q), noms = Object.keys(base), n = function (s) { return s.replace(/[A-E]/g, function (c) { return q.lettres['ABCDE'.indexOf(c)]; }); };
    const c = Math.cos(rad(q.tour)), s = Math.sin(rad(q.tour)), P = {}, angles = {}, marques = {}, textes = {}, cherche = t.cherche(q);
    MEP.g3.cadrer(noms.map(function (k) { const p = base[k]; return [q.miroir * (p[0] * c - p[1] * s), p[0] * s + p[1] * c]; }), [45, 40, 610, 330]).forEach(function (p, i) { P[n(noms[i])] = p; });
    const svg = MEP.g3.feuille(zone, [0, 0, 700, 410], n('Figure de la question'));
    Object.keys(t.trace.marques || {}).forEach(function (k) { marques[n(k)] = t.trace.marques[k]; });
    (t.trace.egaux || []).forEach(function (k, i) { angles[n(k)] = { traits: 1, rayon: 58 + 6 * i }; });
    const lettres = {};
    if (q.type !== 4 && P[n('D')] && q.type !== 1) { const b = P[n('B')], d = P[n('D')], l = MEP.g3.distance(b, d); lettres[n('D')] = [(d[0] - b[0]) / l * 20, (d[1] - b[1]) / l * 20]; }
    MEP.g3.dessiner(svg, { points: P, polygones: (t.trace.polygones || []).map(n), segments: (t.trace.segments || []).map(n), tirets: tout && q.type === 4 ? [n('AC')] : [], marques: marques, droits: (t.trace.droits || []).map(n), angles: angles, lettres: lettres });
    t.donnes(q).forEach(function (d) { textes[n(d[0])] = d[1] + '°'; });
    if (cherche[0]) textes[n(cherche[0])] = tout ? cherche[1] + '°' : '?';
    MEP.t5.angles(svg, P, textes);
  };

  const exo = {
    id: '5G2s2ex4',
    titre: 'Somme des angles (cas complexes)',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/5G2figures'],
    get remarques() { return MEP.t5.remarques; },
    get messages() { return Object.assign({ quadrilatere: 'Faux ! Utilise l’indice !' }, MEP.t5.messages); },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    tirer: function (numero, alea, partie) { const t = partie.serie[numero - 1]; return Object.assign({ type: t, lettres: MEP.g3.lettres(alea, 5, 5), tour: alea.entier(-8, 8), miroir: alea.signe() }, TYPES[t].tirer(alea)); },
    bon: function (q) { return TYPES[q.type].cherche(q)[1]; },
    saisie: function () { return MEP.t5.saisie; },
    verifier: function (q, r) { const c = MEP.t5.juger(exo.bon(q), r); return c === 'faux' && q.type === 4 ? 'quadrilatere' : c; },
    solution: function (q) { return exo.bon(q) + '°'; },
    exemples: function (q) { return MEP.t5.exemples(exo.bon(q)).map(function (e) { return e[1] === 'faux' && q.type === 4 ? [e[0], 'quadrilatere'] : e; }); },
    explication: function (q) { return MEP.t5.dire(nommer(q, TYPES[q.type].dit(q))); },
    consigne: function (q, champ) {
      const h = MEP.html, t = TYPES[q.type], texte = MEP.t5.dire('Indice : ' + nommer(q, t.indice));
      texte.hidden = true;
      const b = h('button', { type: 'button', 'class': 'secondaire', 'aria-expanded': 'false', clic: function () { texte.hidden = !texte.hidden; b.setAttribute('aria-expanded', String(!texte.hidden)); } }, 'Indice');
      const enonce = t.question ? [MEP.g3.phrase(t.question + ' {reponse}', champ)] : [MEP.t5.dire(nommer(q, t.texte)), MEP.g3.phrase(nommer(q, 'La mesure de l’angle ^' + t.cherche(q)[0] + '^ est :') + ' {reponse}', champ)];
      return enonce.concat(h('div', { 'class': 'barre-outils' }, b), texte);
    },
    figure: function (q, zone) {
      dessiner(q, zone);
      return { corriger: function () { MEP.vider(zone); dessiner(q, zone, true); } };
    },
    aide: function (zone) {
      MEP.t5.triangle(zone, { noms: ['R', 'S', 'T'], angles: [80, 65, 35], textes: { 0: '80°', 1: '65°', 2: '35°' } }, 'Triangle RST : angles de 80, 65 et 35 degrés', 'schema');
      MEP.t5.phrases(zone, ['La somme des mesures des trois angles d’un triangle est égale à 180° : ici, 80 + 65 + 35 = 180.', 'Cherche un triangle dont tu connais deux angles, et calcule le troisième. Cet angle peut servir ensuite dans un autre triangle.', 'Triangle isocèle : ses deux angles à la base ont la même mesure. Triangle équilatéral : ses trois angles mesurent 60°.', 'Triangle rectangle : les deux angles qui ne sont pas droits mesurent ensemble 90°.', 'Bissectrice : elle partage un angle en deux angles de même mesure.', 'Le bouton « Indice », sous la question, te donne une piste.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
