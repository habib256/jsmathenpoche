/*
 * exercices/communs/2G2s1isometries.js — triangles isométriques : figures codées et cas d’isométrie (2G2 série 1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// S'appuie sur MEP.rotations2G5 (2G5s1rotations.js), chargé avant lui.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const I = MEP.isometries2G2 = MEP.isometries2G2 || {};
  const R = function () { return MEP.rotations2G5; };
  I.COMMUNS = ['exercices/communs/2G5s1rotations', 'exercices/communs/2G2s1isometries'];

  I.CAS = {
    deuxCotes: 'Si deux triangles ont un angle de même mesure compris entre deux côtés respectivement de même longueur, alors ils sont isométriques.',
    unCote: 'Si deux triangles ont un côté de même longueur compris entre deux angles respectivement de même mesure, alors ils sont isométriques.',
    troisCotes: 'Si deux triangles ont leurs trois côtés respectivement de même longueur, alors ils sont isométriques.'
  };
  // Le nombre d'essais dépend de la question : l'exercice devient une suite d'un seul temps.
  I.essaisParQuestion = function (exo, essais) {
    const e = Object.assign({}, exo), champs = ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'saisie', 'consigne', 'explication', 'figure'];
    e.temps = function (q) {
      const t = { essais: essais(q), depart: exo.depart };
      ['verifier', 'fautes', 'consigne', 'figure', 'explication'].forEach(function (n) { t[n] = exo[n]; });
      ['solution', 'autresJustes', 'exemples', 'saisie'].forEach(function (n) { t[n] = exo[n](q); });
      return [t];
    };
    champs.forEach(function (n) { delete e[n]; });
    return e;
  };
  // Troisième sommet : à la distance a de P et b de Q. cote : 1 ou -1
  I.sommet = function (P, Q, a, b, cote) {
    const d = R().distance(P, Q), x = (a * a - b * b + d * d) / (2 * d), y = Math.sqrt(a * a - x * x) * cote, u = [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d];
    return [P[0] + x * u[0] - y * u[1], P[1] + x * u[1] + y * u[0]];
  };
  // Triangle tourné (degrés), retourné si miroir, puis centré en c
  I.poser = function (t, angle, miroir, c) {
    const a = angle * Math.PI / 180, l = t.map(function (p) { const x = miroir ? -p[0] : p[0], y = p[1]; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; });
    const m = [0, 1].map(function (k) { const v = l.map(function (p) { return p[k]; }); return [Math.min.apply(0, v), Math.max.apply(0, v)]; });
    const s = l.map(function (p) { return [c[0] + p[0] - (m[0][0] + m[0][1]) / 2, c[1] + p[1] - (m[1][0] + m[1][1]) / 2]; });
    s.taille = [m[0][1] - m[0][0], m[1][1] - m[1][0]];
    return s;
  };
  // Figure codée : noms 'ABC', trois points, codage { AB: 1, A: 2 } (nombre de traits d'un côté, d'un angle)
  I.objets = function (noms, points, codage) {
    const o = {}, n = noms.split('');
    n.forEach(function (x, i) { o[x] = ['point', points[i][0], points[i][1]]; });
    o['t' + noms] = ['polygone'].concat(n);
    Object.keys(codage || {}).forEach(function (k) {
      if (k.length === 2) o['k' + k] = ['codage', k[0], k[1], codage[k]];
      else { const r = n.filter(function (x) { return x !== k; }); o['a' + k] = ['angle', r[0], k, r[1], { traits: codage[k], droit: false, rayon: 30 }]; }
    });
    return o;
  };
  I.aideCas = function (zone) {
    const t = [[0, 0], [150, 0], [105, -95]], o = {};
    [['MNP', { MN: 1, MP: 2, M: 1 }, 120], ['RST', { RS: 1, R: 1, S: 2 }, 360], ['UVW', { UV: 1, VW: 2, UW: 3 }, 600]].forEach(function (c) { Object.assign(o, I.objets(c[0], I.poser(t, 0, false, [c[2], 110]), c[1])); });
    const boite = MEP.html('div', {});
    zone.append(boite);
    MEP.creerFigure(boite, { objets: o, mobiles: [], hauteur: 220, titre: 'Trois triangles codés : un angle entre deux côtés, un côté entre deux angles, trois côtés' });
    const dessin = boite.querySelector('svg');
    if (dessin) dessin.setAttribute('viewBox', '0 20 720 170'); // la feuille est coupée sous les triangles
    R().puces(zone, ['*Un angle entre deux côtés :* ' + I.CAS.deuxCotes, '*Un côté entre deux angles :* ' + I.CAS.unCote, '*Trois côtés :* ' + I.CAS.troisCotes, 'Deux côtés marqués des mêmes traits ont la même longueur, deux angles marqués des mêmes traits ont la même mesure.', 'Si deux triangles ont deux angles respectivement de même mesure, leurs troisièmes angles sont aussi de même mesure, car la somme des angles vaut 180°.']);
  };

  if (typeof module !== 'undefined') module.exports = I;
})(typeof window !== 'undefined' ? window : global);
