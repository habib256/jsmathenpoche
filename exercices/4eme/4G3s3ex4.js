/*
 * 4G3s3ex4.js — « Tracés de cercles inscrits »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s3ex4',
      titre: 'Tracés de cercles inscrits',
      questions: 5,
      codes: ['centre', 'rayon'],
      tirer: function (numero, alea) { const t = ['quelconque', 'quelconque', 'rectangle', 'isocele', 'equilateral'][numero - 1]; return { genre: 'cercle', nature: t, n: Q.nommer('ABC', Q.noms(alea, 3)), P: Q.triangleInscrit(alea, t) }; },
      genres: {
        cercle: {
          consigne: function (q) {
            return 'Trace le cercle inscrit dans le triangle ' + Q.dire(q, 'ABC') + { quelconque: '', rectangle: ', rectangle en ' + q.n.A, isocele: ', isocèle en ' + q.n.A, equilateral: ', équilatéral' }[q.nature] + '. ' + Q.DERNIER;
          },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite', 'segment'], objets: Q.triangle(q) }; },
          cible: function (q) { return { cercles: [Q.inscrit(q.P)] }; },
          etapes: Q.etapesInscrit,
          explication: function () { return 'Le centre du cercle inscrit est le point commun aux bissectrices. Son rayon est la distance de ce point à chacun des côtés.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.inscrit(), 'Le cercle inscrit dans un triangle est tangent à ses trois côtés. Son centre est à égale distance des côtés : il est sur les trois bissectrices.',
          ['Trace deux bissectrices du triangle. Elles se coupent en I.', 'Avec l’équerre, trace la perpendiculaire à un côté passant par I : elle le coupe en H.', 'Pointe en I, écarte le compas jusqu’en H et fais un tour complet.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
