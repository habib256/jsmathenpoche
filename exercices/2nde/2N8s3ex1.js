/*
 * 2N8s3ex1.js — « Génération de fonctions » : reprend 3N7s4ex1, dans un ordre fixe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = MEP.reprendre({
    id: '2N8s3ex1',
    titre: 'Génération de fonctions',
    copie_de: '3N7s4ex1',
    // Ordre fixe, comme dans l'original
    preparer: function () { return ['inscrit', 'parallele', 'interieur', 'accoles', 'baignade']; }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
