/*
 * exercices/communs/6G2proprietes.js — les trois propriétés : énoncés, figures codées, démonstrations
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g2 = MEP.g2;

  g2.PROPRIETES = { // numéro : [si, alors]
    1: ['deux droites sont parallèles et si une troisième droite est parallèle à l’une,', 'elle est parallèle à l’autre.'],
    2: ['deux droites sont perpendiculaires à une même droite,', 'ces deux droites sont parallèles.'],
    3: ['deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une,', 'elle est perpendiculaire à l’autre.']
  };
  g2.propriete = function (n) { // liste de nœuds
    const h = MEP.html, p = g2.PROPRIETES[n];
    return [h('strong', { style: 'color:inherit' }, 'Si '), p[0] + ' ', h('strong', { style: 'color:inherit' }, 'alors '), p[1]];
  };
  g2.encadre = function (n) { return MEP.html('p', { style: 'margin:6px 0;padding:8px 10px;border:2px solid #1f5078;border-radius:8px;background:#eef4f9' }, g2.propriete(n)); };

  /* ---------- Figures ---------- */

  // points : numéros et places ; droites : points de chaque droite, dans l'ordre. Les trois premières sont celles de la propriété :
  // pour DEUX, a // b et c ⟂ a (propriétés 2 et 3) ; pour TROIS, a // b // c (propriété 1).
  // Aucune autre paire n'est parallèle ou perpendiculaire, même sans codage.
  const DEUX = {
    lignes: { points: { 1: [0, 70], 2: [140, 0], 3: [25, 112.5], 4: [165, 42.5], 5: [47, -1], 6: [104, 113] }, droites: [[1, 2], [3, 4], [5, 6]] },
    maison: { points: { 1: [20, 110], 2: [140, 110], 3: [140, 45], 4: [80, 0], 5: [20, 45] }, droites: [[1, 5], [2, 3], [1, 2], [5, 4], [4, 3]] },
    trapeze: { points: { 1: [0, 0], 2: [100, 0], 3: [160, 110], 4: [0, 110] }, droites: [[1, 2], [4, 3], [1, 4], [2, 3]] },
    triangle: { points: { 1: [70, 0], 2: [0, 110], 3: [160, 110], 4: [10, 60], 5: [145, 60], 6: [70, 110] }, droites: [[2, 6, 3], [4, 5], [1, 6], [1, 2], [1, 3]] },
    drapeau: { points: { 1: [0, 0], 2: [130, 0], 3: [176, 121], 4: [0, 80], 5: [1280 / 11, 80] }, droites: [[1, 2], [4, 5], [1, 4], [1, 5, 3], [2, 3]] },
    parallelogramme: { points: { 1: [0, 0], 2: [80, 0], 3: [160, 110], 4: [80, 110], 5: [25, 0], 6: [25, 110] }, droites: [[1, 5, 2], [6, 4, 3], [5, 6], [1, 4]] },
    equerre: { points: { 1: [0, 110], 2: [160, 110], 3: [160, 0], 4: [160, 55], 5: [25, 55] }, droites: [[1, 2], [5, 4], [2, 4, 3], [1, 3]] },
    grandL: { points: { 1: [20, 40], 2: [0, 110], 3: [162.5, 110], 4: [130, 45], 5: [55, 110] }, droites: [[1, 5], [4, 3], [2, 4], [2, 5, 3], [1, 2]] },
    quadrilatere: { points: { 1: [0, 25], 2: [140, -5], 3: [155, 65], 4: [21, 123] }, droites: [[1, 4], [2, 3], [1, 2], [4, 3]] },
    poutre: { points: { 1: [30, 63.75], 2: [150, 3.75], 3: [10, 117], 4: [160, 42], 5: [20, 0], 6: [75, 110] }, droites: [[1, 2], [3, 4], [5, 6], [5, 3]] },
    cadre: { points: { 1: [0, 0], 2: [160, 0], 3: [150, 110], 4: [10, 110], 5: [55, 0], 6: [55, 110] }, droites: [[1, 5, 2], [4, 6, 3], [5, 6], [1, 6], [2, 6]] }
  };
  const TROIS = {
    trois: { points: { 1: [0, 60], 2: [150, 0], 3: [10, 90], 4: [160, 30], 5: [20, 120], 6: [170, 60] }, droites: [[1, 2], [3, 4], [5, 6]] },
    secante: { points: { 1: [0, 60], 2: [150, 0], 3: [10, 90], 4: [160, 30], 5: [20, 120], 6: [170, 60], 7: [115, 0], 8: [60, 125] }, droites: [[1, 2], [3, 4], [5, 6], [7, 8]] },
    echelle: { points: { 1: [40, 0], 2: [160, 0], 3: [20, 55], 4: [150, 55], 5: [0, 110], 6: [125, 110] }, droites: [[1, 2], [3, 4], [5, 6], [1, 3, 5], [4, 6]] },
    zigzag: { points: { 1: [0, 0], 2: [70, 0], 3: [0, 55], 4: [105, 55], 5: [0, 110], 6: [160, 110] }, droites: [[1, 2], [3, 4], [5, 6], [2, 3], [4, 5]] },
    diagonales: { points: { 1: [20, 0], 2: [120, 0], 3: [160, 110], 4: [-20, 110], 5: [80 / 14, 550 / 14], 6: [1880 / 14, 550 / 14] }, droites: [[1, 2], [5, 6], [4, 3], [1, 5, 4], [2, 6, 3], [1, 3], [2, 4]] },
    eventail: { points: { 1: [0, 55], 2: [160, 0], 3: [160, 110], 4: [80, 27.5], 5: [80, 82.5], 6: [120, 13.75], 7: [120, 96.25] }, droites: [[4, 5], [6, 7], [2, 3], [1, 4, 6, 2], [1, 5, 7, 3]] },
    enveloppe: { points: { 1: [60, 0], 2: [160, 0], 3: [0, 55], 4: [125, 55], 5: [60, 110], 6: [160, 110] }, droites: [[1, 2], [3, 4], [5, 6], [3, 1], [3, 5], [4, 2], [4, 6]] },
    pyramide: { points: { 1: [70, 0], 2: [0, 110], 3: [160, 110], 4: [70 * 7 / 11, 40], 5: [70 + 90 * 4 / 11, 40], 6: [70 * 3.5 / 11, 75], 7: [70 + 90 * 7.5 / 11, 75] }, droites: [[4, 5], [6, 7], [2, 3], [1, 4, 6, 2], [1, 5, 7, 3]] }
  };
  // Figures dont le codage ne permet d'employer aucune des trois propriétés.
  const AUTRES = {
    cerfVolant: { points: { 1: [0, 55], 2: [32, -9], 3: [160, 55], 4: [32, 119] }, droites: [[1, 2], [2, 3], [3, 4], [4, 1]], droits: [[0, 1], [2, 3]] },
    hauteur: { points: { 1: [60, 0], 2: [0, 110], 3: [160, 110], 4: [60, 110] }, droites: [[1, 4], [2, 4, 3], [1, 2], [1, 3]], droits: [[0, 1]] },
    mixte: { points: { 1: [0, 0], 2: [110, 0], 3: [170, 60], 4: [0, 60], 5: [75, 110], 6: [180, 5] }, droites: [[1, 2], [4, 3], [2, 3], [5, 6]], familles: [[0, 1]], droits: [[2, 3]] },
    deuxFamilles: { points: { 1: [40, 0], 2: [170, 0], 3: [130, 105], 4: [0, 105] }, droites: [[1, 2], [4, 3], [1, 4], [2, 3]], familles: [[0, 1], [2, 3]] },
    uneSecante: { points: { 1: [0, 60], 2: [150, 0], 3: [15, 114], 4: [165, 54], 5: [115, 0], 6: [55, 120] }, droites: [[1, 2], [3, 4], [5, 6]], familles: [[0, 1]] },
    carre: { points: { 1: [50, 0], 2: [50, 110], 3: [160, 0], 4: [160, 110], 5: [0, 40] }, droites: [[1, 2], [3, 4], [1, 4], [3, 2], [5, 1], [5, 2]], familles: [[0, 1]], droits: [[2, 3]] }
  };
  g2.figuresDe = function (propriete) { return Object.keys(propriete === 0 ? AUTRES : propriete === 1 ? TROIS : DEUX); };
  // Figure prête à dessiner : { nom, propriete, points, droites: [{ a, b, points }], familles, droits, abc }
  // o : { L, H, marge, lettres (points nommés) } ; variante : retournements et choix de l'angle droit codé.
  g2.codee = function (nom, propriete, variante, o) {
    const f = propriete === 0 ? AUTRES[nom] : propriete === 1 ? TROIS[nom] : DEUX[nom], cles = Object.keys(f.points), P = {};
    const xs = cles.map(function (c) { return f.points[c][0]; }), ys = cles.map(function (c) { return f.points[c][1]; }), min = Math.min.apply(null, xs), max = Math.max.apply(null, xs), bas = Math.min.apply(null, ys), haut = Math.max.apply(null, ys);
    const k = Math.min((o.L - 2 * o.marge) / (max - min), (o.H - 2 * o.marge) / (haut - bas));
    cles.forEach(function (c) {
      P[c] = [o.L / 2 + k * (variante[0] ? -1 : 1) * (f.points[c][0] - (min + max) / 2), o.H / 2 + k * (variante[1] ? -1 : 1) * (f.points[c][1] - (bas + haut) / 2)];
    });
    const droit = variante[2] ? 1 : 0;
    return { nom: nom, propriete: propriete, points: P, droites: f.droites.map(function (d) { return { a: P[d[0]], b: P[d[d.length - 1]], points: d }; }),
      familles: propriete === 0 ? f.familles || [] : propriete === 1 ? [[0, 1, 2]] : propriete === 2 ? [] : [[0, 1]],
      droits: propriete === 0 ? f.droits || [] : propriete === 1 ? [] : propriete === 2 ? [[0, 2], [1, 2]] : [[droit, 2]], droit: droit };
  };
  g2.variante = function (alea) { return [alea.entier(0, 1), alea.entier(0, 1), alea.entier(0, 1)]; };
  g2.LEGENDE = 'Les droites qui ont la même couleur et le même numéro sont parallèles.';
  // Une petite figure, sans nom, pour un choix.
  g2.vignette = function (nom, propriete, variante) {
    const L = 270, H = 200, f = g2.codee(nom, propriete, variante, { L: L, H: H, marge: 24 });
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'img', 'aria-label': f.droites.length + ' droites ; ' + (f.familles.length ? f.familles.map(function (x) { return x.length + ' parallèles codées'; }).join(', ') : 'pas de parallèles codées') + ' ; ' + f.droits.length + (f.droits.length > 1 ? ' angles droits codés' : ' angle droit codé'), style: 'width:100%;height:auto;max-height:220px;display:block' });
    g2.dessiner(null, f.droites, { svg: svg, L: L, H: H, familles: f.familles, droits: f.droits });
    return svg;
  };
  // Les phrases à compléter sont sous la figure, là où il y a de la place.
  g2.sousFigure = function (zone, q, phrases) {
    if (q.figure.familles.length) zone.append(MEP.html('p', { style: 'margin:2px 10px' }, MEP.html('em', {}, g2.LEGENDE)));
    zone.append(MEP.html('div', { style: 'padding:2px 10px 8px;border-top:1px solid #c9d3dc;font-size:1.05em' }, phrases));
  };
  g2.grandeFigure = function (zone, q) { // q : { figure, lettres ou noms }
    const f = q.figure;
    return g2.dessiner(zone, f.droites, { points: q.lettres ? f.points : {}, lettres: q.lettres, noms: q.noms, H: q.haut || g2.HAUTEUR, familles: f.familles, droits: f.droits, etiquette: 'Figure de ' + f.droites.length + ' droites, avec ses codages' });
  };

  /* ---------- Raisonnement ---------- */

  // Un fait : [ 'par' | 'perp', rang, rang ]. Renvoie sa clé, sans ordre ; null si une droite manque.
  const cle = g2.cleFait = function (f) { return f[0] && f[1] >= 0 && f[2] >= 0 && f[1] !== f[2] ? f[0] + ':' + g2.cle(f[1], f[2]) : 'x'; };
  // Les déductions possibles d'une figure codée : [[donnée, donnée, conclusion], …]
  g2.deductions = function (f) {
    if (f.propriete === 1) return [[0, 1, 2], [1, 0, 2], [2, 0, 1]].map(function (t) { return [['par', t[0], t[1]], ['par', t[0], t[2]], ['par', t[1], t[2]]]; });
    if (f.propriete === 2) return [[['perp', 0, 2], ['perp', 1, 2], ['par', 0, 1]]];
    return [[['par', 0, 1], ['perp', f.droit, 2], ['perp', 1 - f.droit, 2]]];
  };
  // Compare deux données et une conclusion : 'juste', 'donnees' ou 'conclusion'.
  g2.juger = function (f, donnees, conclusion) {
    const d = donnees.map(cle).sort().join(), bonnes = g2.deductions(f).filter(function (t) { return [cle(t[0]), cle(t[1])].sort().join() === d; });
    if (!bonnes.length) return 'donnees';
    return bonnes.some(function (t) { return cle(t[2]) === cle(conclusion); }) ? 'juste' : 'conclusion';
  };
  const MOTS = { par: 'parallèles', perp: 'perpendiculaires' };
  g2.phrase = function (q, f, noms) { // « Les droites (AB) et (CD) sont parallèles. »
    return 'Les droites ' + (noms ? noms[0] : g2.nomSimple(q, f[1])) + ' et ' + (noms ? noms[1] : g2.nomSimple(q, f[2])) + ' sont ' + MOTS[f[0]] + '.';
  };
  g2.demonstration = function (q) { // texte de la correction
    const t = q.faits || g2.deductions(q.figure)[0];
    return g2.riche(g2.phrase(q, t[0]) + ' ' + g2.phrase(q, t[1]) + ' Donc : ' + g2.phrase(q, t[2]).replace('Les', 'les'));
  };

  // Aide : les trois propriétés, chacune avec une figure.
  g2.aideProprietes = function (zone, lesquelles) {
    const h = MEP.html, FIG = { 1: 'trois', 2: 'lignes', 3: 'lignes' };
    lesquelles.forEach(function (n) {
      const v = g2.vignette(FIG[n], n, [0, 0, 0]);
      v.setAttribute('style', 'width:150px;height:auto;flex:none;margin-right:12px');
      zone.append(h('div', { style: 'display:flex;align-items:center;margin:8px 0;border-top:1px solid #c9d3dc;padding-top:6px' }, [v, h('p', { style: 'margin:0' }, g2.propriete(n))]));
    });
    zone.append(h('p', {}, g2.LEGENDE + ' Un petit carré code un angle droit : les deux droites sont perpendiculaires.'));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
