/*
 * exercices/communs/4G6s3instruments.js — triangles obtusangles et droites remarquables aux instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après exercices/communs/5G2droites.js, dont il emploie le tirage, le jugement et la correction.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const I = MEP.inst4G6 = {};
  I.COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites', '4G6s3instruments'];

  // Triangle dont l'angle au sommet de rang 0 est obtus : le pied des hauteurs issues des deux autres sommets est hors des côtés, mais dans la feuille.
  I.tirerObtus = function (alea, demandes) {
    const G = MEP.g3, T = MEP.t5;
    for (;;) {
      const a = alea.entier(130, 250), b = alea.entier(130, 250), angle = alea.entier(105, 135), c = alea.entier(0, 359);
      if (Math.abs(a - b) < 24) continue;
      const V = [0, 0], P = [V, G.vers(V, a, c), G.vers(V, b, c + angle)], x = P.map(function (p) { return p[0]; }), y = P.map(function (p) { return p[1]; });
      const d = [360 - (Math.min.apply(null, x) + Math.max.apply(null, x)) / 2, 210 - (Math.min.apply(null, y) + Math.max.apply(null, y)) / 2];
      const q = { demandes: demandes, pts: P.map(function (p) { return G.arrondi([p[0] + d[0], p[1] + d[1]]); }) };
      if (!T.dansFeuille(q.pts, 45) || [1, 2].some(function (i) { const e = T.elements(q, i); return G.deg(e.a, e.s, e.b) < 15; })) continue;
      if (!demandes.every(function (k) { return T.faisable(q, k[0], k[1]); }) || !demandes.some(function (k) { return T.distinctes(q, k[0], k[1]); })) continue;
      q.noms = G.lettres(alea, 3, 3);
      return q;
    }
  };
  // Messages des quatre natures de droites réunies.
  I.messages = function () { return ['mediatrice', 'bissectrice', 'hauteur', 'mediane'].reduce(function (m, n) { return Object.assign(m, MEP.t5.exerciceDroites({ nature: n }).messages); }, {}); };
  I.OUTILS = ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'compas'];
  const CONSEILS = {
    mediatrice: ['Au compas : le même écartement, plus grand que la moitié du côté, depuis chaque extrémité.', 'À l’équerre : marque le milieu du côté, puis trace la perpendiculaire en ce point.'],
    bissectrice: ['Au rapporteur : mesure l’angle, puis marque un point à la moitié de la mesure.', 'Au compas : un arc de centre le sommet, puis deux arcs de même rayon depuis les points obtenus sur les côtés.'],
    hauteur: ['Pose un côté de l’angle droit de l’équerre le long du côté opposé, puis fais-la glisser jusqu’au sommet.', 'La hauteur peut tomber en dehors du triangle : prolonge alors le côté.'],
    mediane: ['Mesure le côté opposé, marque son milieu, puis trace la droite qui passe par le sommet et par ce milieu.']
  };
  I.aide = function (zone, nature) {
    MEP.t5.figures(zone, nature === 'hauteur' ? ['hauteur', 'dehors'] : [nature]);
    MEP.g3.liseAide(zone, MEP.t5.definition(nature), CONSEILS[nature]);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
