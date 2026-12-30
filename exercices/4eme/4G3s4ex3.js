/*
 * 4G3s4ex3.js — « Tracé au compas »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3tangentes'];

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s4ex3',
      titre: 'Tracé au compas',
      questions: 5,
      modules: Q.modules.concat('exercices/communs/4G3tangentes'),
      messages: Q.messagesTangente,
      tirer: function (numero, alea) { return Q.tirerTangente(alea, numero); },
      genres: { tangente: Q.tangente(false) },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.tangente(), 'La tangente à un cercle en un point T de ce cercle est la droite perpendiculaire au rayon [OT] qui passe par T. On la construit au compas comme une médiatrice.',
          ['Trace la droite (OT), si elle n’est pas déjà tracée.', 'Pointe en T : deux arcs de même rayon coupent (OT) de chaque côté, en deux points E et F. T est le milieu de [EF].', 'Pointe en E, puis en F, avec un même écartement plus grand : les arcs se croisent de chaque côté de (OT).', 'La médiatrice de [EF] passe par T et par ces croisements : c’est la tangente.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
