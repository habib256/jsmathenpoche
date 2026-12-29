/*
 * exercices/communs/5G2figures.js — triangles dessinés d’après leurs angles, mesures en degrés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.t5 = MEP.t5 || {};
  const rad = function (d) { return d * Math.PI / 180; };

  /* ---------- Dessin ---------- */

  // Sommets d'un triangle dont les angles sont donnés, le plus grand en haut ; tour : inclinaison, miroir : -1 ou 1.
  T.points = function (angles, cadre, tour, miroir) {
    const m = angles.indexOf(Math.max.apply(null, angles)), i = (m + 1) % 3, j = (m + 2) % 3, l = Math.sin(rad(angles[j])) / Math.sin(rad(angles[m]));
    const P = [];
    P[i] = [0, 0];
    P[j] = [1000, 0];
    P[m] = [1000 * l * Math.cos(rad(angles[i])), -1000 * l * Math.sin(rad(angles[i]))];
    const c = Math.cos(rad(tour || 0)), s = Math.sin(rad(tour || 0));
    return MEP.g3.cadrer(P.map(function (p) { return [(miroir || 1) * (p[0] * c - p[1] * s), p[0] * s + p[1] * c]; }), cadre);
  };
  // Mesures d'angles : dans un angle étroit, le texte s'éloigne du sommet jusqu'à tenir entre les côtés.
  T.angles = function (svg, P, textes) {
    Object.keys(textes).forEach(function (nom) {
      const s = P[nom[1]], d1 = MEP.direction(s, P[nom[0]]), e = ((MEP.direction(s, P[nom[2]]) - d1 + 540) % 360 + 360) % 360 - 180, axe = d1 + e / 2, large = 5 * textes[nom].length + 3;
      const d = Math.max(44, (Math.abs(Math.sin(rad(axe))) * large + Math.abs(Math.cos(rad(axe))) * 9 + 4) / Math.sin(Math.min(Math.PI / 2, rad(Math.abs(e) / 2))));
      const f = { points: P, lettres: false, angles: {} };
      f.angles[nom] = { rayon: Math.max(22, d - Math.abs(Math.cos(rad(axe))) * large - Math.abs(Math.sin(rad(axe))) * 10 - 5) };
      MEP.g3.dessiner(svg, f);
      MEP.g3.ecrire(MEP.polaire(s[0], s[1], d, axe), textes[nom], svg);
    });
  };
  // f : { noms, angles, tour, miroir, textes { 0: '50°' }, marques { '01': 1 }, droits [0] } ; les sommets sont désignés par leur rang.
  T.triangle = function (zone, f, nom, classe) {
    const cadre = classe ? [35, 30, 430, 170] : [45, 45, 610, 290], pts = T.points(f.angles, cadre, f.tour, f.miroir), P = {}, textes = {}, marques = {};
    const autour = function (i) { return f.noms[(i + 1) % 3] + f.noms[i] + f.noms[(i + 2) % 3]; };
    f.noms.forEach(function (n, i) { P[n] = pts[i]; });
    Object.keys(f.textes || {}).forEach(function (i) { if (f.textes[i]) textes[autour(Number(i))] = f.textes[i]; });
    Object.keys(f.marques || {}).forEach(function (s) { marques[f.noms[s[0]] + f.noms[s[1]]] = f.marques[s]; });
    const svg = MEP.g3.feuille(zone, classe ? [0, 0, 500, 230] : [0, 0, 700, 380], nom, classe);
    MEP.g3.dessiner(svg, { points: P, polygones: [f.noms.join('')], marques: marques, droits: (f.droits || []).map(autour) });
    T.angles(svg, P, textes);
    return svg;
  };
  // La même figure, pour l'explication : un bloc à mettre sous le texte.
  T.schema = function (f, nom) { const d = MEP.html('div', { style: 'max-width:420px' }); T.triangle(d, f, nom, 'schema'); return d; };
  T.angle = function (noms, i) { return '^' + noms[(i + 2) % 3] + noms[i] + noms[(i + 1) % 3] + '^'; };
  // Un texte sans champ ni nom d'angle s'écrit en lignes serrées.
  T.dire = function (t) { return t.indexOf('^') < 0 ? MEP.html('p', {}, t) : MEP.g3.phrase(t); };
  T.phrases = function (zone, liste) { liste.forEach(function (t) { zone.append(typeof t === 'string' ? T.dire(t) : t); }); };

  /* ---------- Une mesure d'angle, avec son unité ---------- */

  T.touches = '1234567890'.split('').concat('°');
  T.saisie = { type: 'champs', touches: T.touches, max: 5, etiquette: 'Mesure de l’angle, avec son unité' };
  T.remarques = { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite ! Écris un nombre, puis l’unité.' };
  T.messages = { unite: 'Oui, mais tu as oublié l’unité !', unitefaux: 'Faux ! De plus, il manque l’unité !', faux: 'Faux !' };
  // partiels { code: valeur } : erreurs reconnues
  T.juger = function (attendu, r, partiels) {
    if (!r) return 'vide';
    const m = /^(0|[1-9]\d*)(°?)$/.exec(r);
    if (!m) return 'ecriture';
    const v = Number(m[1]);
    if (v === attendu) return m[2] ? 'juste' : 'unite';
    if (!m[2]) return 'unitefaux';
    return Object.keys(partiels || {}).filter(function (c) { return partiels[c] === v; })[0] || 'faux';
  };
  T.exemples = function (attendu, partiels) {
    const l = [[String(attendu), 'unite'], [String(attendu + 1), 'unitefaux'], [attendu + 1 + '°', T.juger(attendu, attendu + 1 + '°', partiels)], ['°', 'ecriture'], ['0' + attendu + '°', 'ecriture']];
    Object.keys(partiels || {}).forEach(function (c) { if (partiels[c] !== attendu) l.push([partiels[c] + '°', c]); });
    return l;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
