/*
 * exercices/communs/5G3particuliers.js — construire un rectangle, un losange ou un carré
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après 6G3figures et 6G3construire. 30 unités = 1 cm.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g3, K = MEP.particuliers = {};

  K.NOMS = { rectangle: 'rectangle', losange: 'losange', carre: 'carré' };
  K.TYPES = ['rectangle', 'losange', 'carre'];
  K.modules = G.modules.concat('exercices/communs/6G2figures', 'exercices/communs/6G2tracer', 'exercices/communs/5G3particuliers');
  // Deux nombres différents parmi trois.
  K.deux = function (alea, liste) { return alea.parmi(2, liste); };
  // Lettres qui se suivent ; sans : une lettre à éviter.
  K.lettres = function (alea, n, sans) {
    for (;;) {
      const a = alea.entier(65, 90 - n), l = [];
      for (let i = 0; i < n; i += 1) l.push(String.fromCharCode(a + i));
      if (!sans || l.indexOf(sans) < 0) return l;
    }
  };
  // Sommets dans l'ordre du contour, tournés de « tour » degrés. a, b : demi-côtés d'un rectangle, demi-diagonales d'un losange.
  K.sommets = function (type, a, b, centre, tour) {
    const l = type === 'losange' ? [[-a, 0], [0, -b], [a, 0], [0, b]] : [[-a, -b], [a, -b], [a, b], [-a, b]], c = Math.cos(tour * Math.PI / 180), s = Math.sin(tour * Math.PI / 180);
    return l.map(function (p) { return G.arrondi([centre[0] + p[0] * c - p[1] * s, centre[1] + p[0] * s + p[1] * c]); });
  };
  // Le contour commence par un sommet au hasard et tourne dans un sens au hasard.
  K.melanger = function (alea, S) { const k = alea.entier(0, 3), s = alea.signe(); return [0, 1, 2, 3].map(function (i) { return S[(k + s * i + 8) % 4]; }); };
  K.nommer = function (nom, S) { const P = {}; nom.split('').forEach(function (n, i) { P[n] = S[i]; }); return P; };
  // Voisins et sommet opposé d'un sommet, d'après le nom du quadrilatère.
  K.autour = function (nom, X) { const i = nom.indexOf(X); return { avant: nom[(i + 3) % 4], apres: nom[(i + 1) % 4], oppose: nom[(i + 2) % 4] }; };
  K.centre = function (P, nom) { return G.centre(nom.split('').map(function (n) { return P[n]; })); };
  K.points = function (P, noms) { return noms.map(function (n) { return G.point(P[n], n); }); };
  K.OUTILS = { complet: ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'compas'] };
  // Rapporteur : centre en s, un zéro du côté de a, l'angle vers b.
  K.rapporteur = function (s, a, b) {
    const c = MEP.direction(s, a), e = MEP.geo.ecartAngle(c, MEP.direction(s, b));
    return { x: s[0], y: s[1], rotation: MEP.normaliser(e < 0 ? c : c + 180) };
  };
  // Droite dessinée de part et d'autre de s, vers p.
  K.droite = function (s, p, bord) { const c = MEP.direction(s, p); return G.droite(s, G.vers(s, 100, c), bord); };
  // Propriété qui sert à la correction.
  K.PROPRIETE = {
    rectangle: 'Un rectangle a ses côtés opposés parallèles et de même longueur, et quatre angles droits.',
    losange: 'Un losange a ses côtés opposés parallèles et ses quatre côtés de même longueur.',
    carre: 'Un carré est à la fois un rectangle et un losange : quatre angles droits et quatre côtés de même longueur.'
  };
  K.DIAGONALES = {
    rectangle: 'Les diagonales d’un rectangle ont le même milieu et la même longueur.',
    losange: 'Les diagonales d’un losange ont le même milieu et sont perpendiculaires.',
    carre: 'Les diagonales d’un carré ont le même milieu, la même longueur et sont perpendiculaires.'
  };
  // Dessin d'aide, de la largeur d'une fenêtre d'aide.
  K.dessin = function (zone, cadre, titre) { const d = MEP.html('div', { style: 'max-width:380px' }); zone.append(d); return G.feuille(d, cadre, titre, 'schema'); };
  K.arc = function (svg, c, p, demi) {
    const r = G.distance(c, p), d = MEP.direction(c, p), t = function (x) { return MEP.polaire(c[0], c[1], r, x).map(function (v) { return v.toFixed(1); }).join(' '); };
    MEP.svg('path', { 'class': 'arc', d: 'M' + t(d - demi) + 'A' + r + ' ' + r + ' 0 0 1 ' + t(d + demi) }, svg);
  };
  K.p = function (zone, texte, titre) { zone.append(MEP.html('p', titre ? { style: 'font-weight:bold' } : {}, texte)); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
