/*
 * figures.js — petits outils de dessin SVG
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  MEP.svg = function (balise, attributs, parent, texte) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', balise);
    Object.keys(attributs || {}).forEach(function (n) { e.setAttribute(n, attributs[n]); });
    if (texte !== undefined) e.textContent = texte;
    if (parent) parent.append(e);
    return e;
  };

  // Angles en degrés, comptés dans le sens des aiguilles d'une montre (y vers le bas).
  MEP.polaire = function (x, y, rayon, degres) {
    const a = degres * Math.PI / 180;
    return [x + rayon * Math.cos(a), y + rayon * Math.sin(a)];
  };
  MEP.direction = function (de, vers) { return Math.atan2(vers[1] - de[1], vers[0] - de[0]) * 180 / Math.PI; };

  // Secteur qui marque un angle : part de « depart » et tourne de « balayage » degrés.
  MEP.secteur = function (x, y, rayon, depart, balayage, parent) {
    const p = function (d) { return MEP.polaire(x, y, rayon, d).map(function (v) { return v.toFixed(2); }).join(' '); };
    const arc = 'A' + rayon + ' ' + rayon + ' 0 0 ' + (balayage > 0 ? 1 : 0) + ' ' + p(depart + balayage);
    MEP.svg('path', { 'class': 'secteur', d: 'M' + x + ' ' + y + 'L' + p(depart) + arc + 'Z' }, parent);
    MEP.svg('path', { 'class': 'arc', d: 'M' + p(depart) + arc }, parent);
  };
  MEP.trait = function (a, b, parent) {
    return MEP.svg('line', { 'class': 'trait', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, parent);
  };
  MEP.croix = function (x, y, parent) {
    MEP.svg('path', { 'class': 'trait', d: 'M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0-8l-8 8' }, parent);
  };
  MEP.lettre = function (x, y, texte, parent) {
    MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em' }, parent, texte);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
