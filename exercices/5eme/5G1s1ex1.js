/*
 * 5G1s1ex1.js — « Double pliage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COLONNES = 15, LIGNES = 9, CARREAU = 44, X0 = 30, Y0 = 12; // papier pointé ; à la question 3, la même figure en unités de la feuille
  const COULEURS = ['#0b4f9e', '#1c6b6b', '#a81414'], ROLES = ['bleu', 'vert', 'rouge'];
  const px = function (p) { return [X0 + CARREAU * p[0], Y0 + CARREAU * p[1]]; };
  const cotes = function (t) { return [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]; };
  const milieu = function (t) { return [0, 1].map(function (k) { return (t[0][k] + t[1][k] + t[2][k]) / 3; }); };
  // Les trois triangles : 1, puis son symétrique par rapport à (d1), puis celui de 2 par rapport à (d2).
  const triangles = function (q) { const t2 = q.t.map(function (p) { return [2 * q.O[0] - p[0], p[1]]; }); return [q.t, t2, t2.map(function (p) { return [p[0], 2 * q.O[1] - p[1]]; })]; };
  const traits = function (q) { const t = triangles(q); return q.n === 4 ? q.t.map(function (p, i) { return [p, t[2][i]]; }) : cotes(t[q.n === 1 ? 1 : 2]); };
  const axes = function (q) { return [{ nom: 'd1', d: [[q.O[0], 0], [q.O[0], LIGNES]] }].concat(q.n > 1 ? [{ nom: 'd2', d: [[0, q.O[1]], [COLONNES, q.O[1]]] }] : []); };
  const dessiner = function (g, place, t, i, clair) { // triangle numéroté ; le troisième est en tirets
    const m = place(milieu(t)[0], milieu(t)[1]);
    MEP.svg('path', { d: 'M' + t.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L') + 'Z', fill: COULEURS[i], 'fill-opacity': clair ? 0.04 : 0.12, stroke: COULEURS[i], 'stroke-opacity': clair ? 0.45 : 1, 'stroke-width': 3, 'stroke-dasharray': i === 2 ? '11 5' : 'none' }, g);
    MEP.svg('text', { x: m[0], y: m[1], dy: '.35em', 'font-size': 20, 'font-weight': 'bold', style: 'fill:' + COULEURS[i] }, g, String(i + 1));
  };
  const centre = function (g, place, q) { MEP.gc.dessinerCentre(g, place, q.O, 'O', [15, -15]); };
  const exo = {
    id: '5G1s1ex1',
    titre: 'Double pliage',
    questions: 5,
    essais: 2,
    modules: ['figures', 'quadrillage', 'transformations', 'exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1'],
    remarques: {
      vide: function (q) { return q.n === 3 ? 'Il faut faire tourner le triangle ! Tire la poignée ronde, ou sers-toi des boutons.' : 'Tu n’as pas tracé de segment.'; },
      incomplet: 'Ta figure est incomplète !',
      trop: function (q, r) { return 'Tu as fait trop de traits ! Il faut en effacer ' + (MEP.g6.NOMBRES[exo.lus(r).length - 3] || exo.lus(r).length - 3) + ' !'; }
    },
    messages: { faux: function (q, r) { return q.n === 3 ? 'Faux !' : MEP.g6.erreurs(exo.mauvais(q, r)); } },
    // La même figure sert aux cinq questions. Les droites passent entre les points du papier.
    preparer: function (alea) {
      for (;;) {
        const O = [alea.un([6.5, 7.5, 8.5]), alea.un([3.5, 4.5])], m = Math.min(O[0], COLONNES - O[0]), t = [0, 1, 2].map(function () { return [O[0] - alea.entier(0, m - 0.5) - 0.5, O[1] - alea.entier(0, O[1] - 0.5) - 0.5]; });
        const croix = function (a, o, b) { return Math.abs((a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])); };
        if (croix(t[0], t[1], t[2]) < 6 || cotes(t).some(function (c) { return Math.hypot(c[0][0] - c[1][0], c[0][1] - c[1][1]) < 2 || croix(c[0], O, c[1]) < 2; })) continue;
        return { O: O, t: t };
      }
    },
    tirer: function (numero, alea, partie) { return { n: numero, O: partie.serie.O, t: partie.serie.t }; },
    consigne: function (q) {
      return ['En traçant exactement trois segments, construis le symétrique du triangle 1 (bleu) par rapport à la droite (d1).',
        'En traçant exactement trois segments, construis le symétrique du triangle 2 (vert) par rapport à la droite (d2).',
        'Fais tourner le triangle 1 (bleu) autour du point O pour le superposer au triangle 3 (rouge, en tirets).',
        'Relie chaque sommet du triangle 1 (bleu) au sommet qui lui correspond dans le triangle 3 (rouge, en tirets).',
        'En traçant exactement trois segments, retrace le triangle 3 : celui qui était rouge à la question précédente.'][q.n - 1];
    },
    lus: function (r) { return r.figure ? r.figure.split(' ') : []; },
    solution: function (q) { return q.n === 3 ? { calque: '180' } : { figure: MEP.ecrireSegments(traits(q)) }; },
    mauvais: function (q, r) { const s = exo.solution(q).figure.split(' '); return exo.lus(r).filter(function (t) { return s.indexOf(t) < 0; }).length; },
    verifier: function (q, r) {
      if (q.n === 3) return MEP.comparerCalque(r, 180);
      const n = exo.lus(r).length;
      return !n ? 'vide' : n < 3 ? 'incomplet' : n > 3 ? 'trop' : exo.mauvais(q, r) ? 'faux' : 'juste';
    },
    explication: function (q) {
      return ['Chaque sommet et son symétrique sont à la même distance de la droite (d1), de chaque côté.', 'Chaque sommet et son symétrique sont à la même distance de la droite (d2), de chaque côté.', 'Après un demi-tour (180°) autour du point O, les deux triangles se superposent. Deux pliages, le long de deux droites perpendiculaires, donnent donc un demi-tour.',
        'Les trois segments passent par le point O, et O est leur milieu : les triangles 1 et 3 sont symétriques par rapport au point O.', 'Le point O est le milieu de chaque segment qui joint un sommet à son symétrique.'][q.n - 1];
    },
    saisie: function (q) {
      const t = triangles(q);
      if (q.n === 3) return { type: 'transformations:calque', figure: [['polygone', t[0].map(px)]], centre: px(q.O), nomCentre: 'O', pas: 5, fond: function (g) {
        const place = function (x, y) { return px([x, y]); };
        for (let x = 0; x <= COLONNES; x++) for (let y = 0; y <= LIGNES; y++) MEP.svg('circle', { cx: px([x, y])[0], cy: px([x, y])[1], r: 2.2, fill: '#7a8794' }, g);
        axes(q).forEach(function (a) { MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M' + px(a.d[0]).join(' ') + 'L' + px(a.d[1]).join(' ') }, g); });
        dessiner(g, place, t[0], 0, true); dessiner(g, place, t[1], 1, true); dessiner(g, place, t[2], 2);
      } };
      return { type: 'quadrillage', colonnes: COLONNES, lignes: LIGNES, papier: 'points', champs: { figure: { genre: 'segments' } }, fond: function (g, place) {
        exo.dessin = { g: g, place: place };
        MEP.g6.dessinerAxes(g, place, axes(q));
        if (q.n === 5) q.t.forEach(function (p) { // pointillés : du sommet, à travers O, jusqu'au bord du papier
          const d = [q.O[0] - p[0], q.O[1] - p[1]], k = Math.min((COLONNES - p[0]) / d[0], (LIGNES - p[1]) / d[1]);
          MEP.svg('path', { d: 'M' + place(p[0], p[1]).join(' ') + 'L' + place(p[0] + k * d[0], p[1] + k * d[1]).join(' '), fill: 'none', stroke: '#1c2733', 'stroke-width': 1.8, 'stroke-dasharray': '3 6' }, g);
        });
        dessiner(g, place, t[0], 0, q.n === 2);
        if (q.n === 2) dessiner(g, place, t[1], 1);
        if (q.n === 4) dessiner(g, place, t[2], 2);
        if (q.n === 5) centre(g, place, q);
      } };
    },
    figure: function (q, zone, champ) {
      zone.append(champ(q.n === 3 ? 'calque' : 'quadrillage'));
      return { bloquer: function () { // la question est finie : le pliage, ou le point O
        const d = exo.dessin, t = triangles(q);
        if (q.n > 2 || !d) { if (q.n === 4 && d) centre(d.g, d.place, q); return; }
        const a = axes(q)[q.n - 1].d.map(function (p) { return d.place(p[0], p[1]); });
        MEP.animerTransformation(d.g, [['polygone', t[q.n - 1].map(function (p) { return d.place(p[0], p[1]); })]], ['axiale', a[0], a[1]], { duree: 2500 }).lancer();
      } };
    },
    aide: function (zone) {
      const g5 = MEP.g5, C = [[1, 0], [3, 1], [1, 2]], s = function (p, i) { return { p: p, nom: 'EFGE’F’G’'.match(/[A-Z]’?/g)[i] }; };
      const B = C.map(function (p) { return [9 - p[0], p[1]]; }), D = C.map(function (p) { return [9 - p[0], 5 - p[1]]; });
      g5.dessinAide(zone, 9, 5, 'Un triangle EFG et son symétrique par rapport à une droite verticale', [{ a: [4.5, 0], b: [4.5, 5], nom: '(m)' }], C.concat(B).map(s), cotes(C).concat(cotes(B)));
      g5.puces(zone, ['Pliage : pour chaque sommet, compte les points du papier jusqu’à la droite. Son symétrique est aussi loin, de l’autre côté. Ici, E est le quatrième point avant la droite, E’ est le quatrième point après.']);
      const h = MEP.html('div', {}); zone.append(h);
      g5.dessinAide(h, 9, 5, 'Le triangle EFG et le triangle obtenu après deux pliages, avec le segment qui joint les sommets E et E’', [], C.concat(D).map(s).concat([{ p: [4.5, 2.5], nom: 'M' }]), cotes(C).concat(cotes(D), [[C[0], D[0]]]));
      g5.puces(zone, ['Après deux pliages, le long de deux droites perpendiculaires, le triangle a fait un demi-tour autour du point M où ces droites se coupent.', 'M est le milieu de chaque segment qui joint un sommet à celui qui lui correspond : on dit que les deux triangles sont symétriques par rapport au point M.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
