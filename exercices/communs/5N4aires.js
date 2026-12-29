/*
 * 5N4aires.js — rectangles partagés pour la distributivité (5N4, série 3, exercices 1 et 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Figure de somme (moins: false) : ABCD est coupé en AMND et MBCN.
  // Figure de différence (moins: true) : ABCD est ce qui reste de AMND quand on enlève BMNC.
  // coupe: true, les deux morceaux sont distingués ; false, la vue d'ensemble de ABCD.
  MEP.aires5N4 = function (svg, y, o) {
    const x = 90, l = 260, h = 110, m = x + 185, d = x + l, g = MEP.svg('g', {}, svg);
    const rect = function (a, b, fond) { MEP.svg('rect', { 'class': 'forme', x: a, y: y, width: b - a, height: h, style: 'fill:' + fond }, g); };
    const texte = function (a, b, t, ital) { MEP.svg('text', { 'class': 'lettre', x: a, y: b, dy: '.35em', style: ital ? 'font-style:italic' : '' }, g, t); };
    const trait = function (c, pointille) { MEP.svg('path', { 'class': 'trait', d: c, style: pointille ? 'stroke-dasharray:6 5' : '' }, g); };
    const petite = function (v) { return /^[a-z]$/.test(v); };
    if (o.moins) {
      rect(m, d, '#fff' + (o.coupe ? '' : ';stroke-dasharray:6 5')); rect(x, m, '#f6c9c4');
      // longueur totale, avec une double flèche
      trait('M' + x + ' ' + (y - 42) + 'H' + d + 'M' + (x + 9) + ' ' + (y - 48) + 'l-9 6 9 6M' + (d - 9) + ' ' + (y - 48) + 'l9 6-9 6');
      MEP.svg('rect', { x: (x + d) / 2 - 18, y: y - 56, width: 36, height: 28, style: 'fill:#fff' }, g);
      texte((x + d) / 2, y - 42, o.a, petite(o.a));
    } else {
      rect(x, m, '#f6c9c4'); rect(m, d, o.coupe ? '#bcd6f2' : '#f6c9c4');
      if (!o.coupe) { rect(x, d, '#f6c9c4'); trait('M' + m + ' ' + y + 'V' + (y + h), true); }
      texte((x + m) / 2, y - 16, o.a, petite(o.a));
    }
    texte((m + d) / 2, y - 16, o.b, petite(o.b));
    texte(x - 22, y + h / 2, o.k, petite(o.k));
    const n = o.moins ? ['A', 'M', 'N', 'D', 'B', 'C'] : ['A', 'B', 'C', 'D', 'M', 'N'];
    texte(x - 14, y - 12, n[0]); texte(d + 14, y - 12, n[1]); texte(d + 14, y + h + 14, n[2]); texte(x - 14, y + h + 14, n[3]); texte(m, y - 16, n[4]); texte(m, y + h + 18, n[5]);
    return g;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
