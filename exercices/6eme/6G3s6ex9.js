/*
 * 6G3s6ex9.js — « Carré par les diagonales (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    return MEP.g3.parDiagonales({
      id: '6G3s6ex9',
      titre: 'Carré par les diagonales (Tracenpoche)',
      carre: true,
      aides: [{ mesures: true, cercle: true, perpendiculaire: true }, { mesures: true, angles: true, perpendiculaire: true }, { boutons: { cercle: 'Cercle de diamètre [AC]', perpendiculaire: 'Perpendiculaire en I' } }]
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js
