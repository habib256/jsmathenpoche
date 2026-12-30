/*
 * 2N7s3ex3.js — « Antécédents, équations » : reprend 3N7s3ex3 (programme d'origine identique)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const exo = racine.MEP.reprendre({
    id: '2N7s3ex3',
    copie_de: '3N7s3ex3',
    toujoursExpliquer: function (q) { return q.numero > 5; }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
