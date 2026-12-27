/*
 * 6N6donnees.js — outils communs aux exercices sur les données (6N6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  MEP.donnees = {
    // Les nombres écrits au milieu des secteurs ne se chevauchent pas (même calcul de place que graphiques.js).
    lisible: function (valeurs, demi) {
      const total = valeurs.reduce(function (s, v) { return s + v; }, 0);
      let de = 0;
      const lieux = valeurs.map(function (v) {
        const a = ((demi ? 180 : -90) + (de + v / 2) * (demi ? 180 : 360) / total) * Math.PI / 180;
        de += v;
        return [83.2 * Math.cos(a), 83.2 * Math.sin(a)];
      });
      return lieux.every(function (p, i) { return lieux.slice(i + 1).every(function (r) { return Math.abs(p[0] - r[0]) >= 56 || Math.abs(p[1] - r[1]) >= 30; }); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
