/*
 * exercices/communs/4G1construire.js — triangle rectangle : constructions au compas, codages posés sur la feuille d’instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g41 = MEP.g41 || {};

  G.PLAN = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G1construire'];

  // Codages et longueurs, posés sur la figure donnée. f : figure de MEP.g3.dessiner ; textes : [[position, texte]…].
  G.coder = function (zone, f, textes) {
    const g = MEP.svg('g', { style: 'pointer-events:none' }, zone.querySelector('.calque-donnees'));
    MEP.g3.dessiner(g, Object.assign({ lettres: false }, f));
    (textes || []).forEach(function (t) { MEP.g3.ecrire(t[0], t[1], g); });
  };
  // Les deux points communs à deux arcs de même rayon, de centres a et b.
  G.croisements = function (a, b, rayon) { return [-1, 1].map(function (c) { return MEP.g3.sommet(a, b, rayon, rayon, c); }); };
  // Médiatrice de [ab] au compas.
  G.etapesMediatrice = function (P, a, b) {
    const g = MEP.g3, A = P[a], B = P[b], r = Math.round(0.65 * g.distance(A, B)), I = G.croisements(A, B, r), nom = '[' + a + b + ']';
    return [
      { texte: 'Pointe en ' + a + ', avec un écartement plus grand que la moitié de ' + a + b + ', on trace deux arcs.', instruments: { compas: g.compas(A, I[0], r) }, objets: [g.arc(A, I[0]), g.arc(A, I[1])] },
      { texte: 'On garde le même écartement et on recommence avec la pointe en ' + b + '.', instruments: { compas: g.compas(B, I[0], r) }, objets: [g.arc(B, I[0]), g.arc(B, I[1])] },
      { texte: 'La droite qui passe par les deux croisements est la médiatrice de ' + nom + '.', instruments: { regle: g.regle(I[0], I[1]) }, objets: [g.droite(I[0], I[1], 'regle')] }
    ];
  };
  const arcs = G.arcs = function (r) { return r.objets.filter(function (o) { return o.type === 'arc' || o.type === 'cercle'; }); };
  // Le plus long tracé rond de même centre et de même rayon que o, en degrés.
  G.tour = function (r, o) { return MEP.geo.couverture(arcs(r), o.centre, o.rayon, 1); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
