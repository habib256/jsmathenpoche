/*
 * 6G0logiciel.js — ce que partagent les exercices de prise en main du logiciel (6G0, série 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  MEP.logiciel = {
    puces: function (zone, liste) { zone.append(MEP.html('ul', {}, liste.map(function (t) { return MEP.html('li', {}, t); }))); },
    // Consigne en paragraphes ; chaque paragraphe : texte, ou liste de textes et de nœuds.
    paragraphes: function (liste) { return liste.map(function (p) { return MEP.html('p', {}, p); }); }
  };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
