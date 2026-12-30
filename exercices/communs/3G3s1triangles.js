/*
 * 3G3s1triangles.js — nature d’un triangle tracé dans un solide ou une sphère (3G3s1ex4, 3G3s2ex3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const d2 = function (a, b) { return a.reduce(function (s, x, i) { return s + (x - b[i]) * (x - b[i]); }, 0); }, pres = function (a, b) { return Math.abs(a - b) < 1e-6 * (Math.abs(a) + Math.abs(b)); };
  const NATURES = [['isocele', 'isocèle'], ['rectangle', 'rectangle'], ['equilateral', 'équilatéral'], ['rectangle-isocele', 'rectangle isocèle'], ['quelconque', 'quelconque']];
  MEP.triangles3G3 = {
    NATURES: NATURES,
    choix: NATURES.map(function (n) { return [n[0], n[1]]; }),
    // Nature exacte d'après les coordonnées : { nature, sommet (rang 0 à 2, ou −1) }.
    nature: function (p) {
      const c = [0, 1, 2].map(function (i) { return [d2(p[i], p[(i + 1) % 3]), d2(p[i], p[(i + 2) % 3]), d2(p[(i + 1) % 3], p[(i + 2) % 3])]; });
      const iso = [0, 1, 2].filter(function (i) { return pres(c[i][0], c[i][1]); }), rect = [0, 1, 2].filter(function (i) { return pres(c[i][0] + c[i][1], c[i][2]); });
      if (iso.length > 1) return { nature: 'equilateral', sommet: -1 };
      if (iso.length && rect.length) return { nature: 'rectangle-isocele', sommet: rect[0] };
      return rect.length ? { nature: 'rectangle', sommet: rect[0] } : iso.length ? { nature: 'isocele', sommet: iso[0] } : { nature: 'quelconque', sommet: -1 };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
