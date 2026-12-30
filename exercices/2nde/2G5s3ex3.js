/*
 * 2G5s3ex3.js — « Segments, droites »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5;
    return R.construire(false, {
      id: '2G5s3ex3',
      titre: 'Segments, droites',
      tirer: function (numero, alea) {
        return R.tirerTrait(alea, numero < 4 ? 'segment' : 'droite', ['rayon', 'aligne', 'libre', 'aligne', 'libre'][numero - 1], R.angleObtusOuAigu(alea, 67, 15, 110, 20));
      },
      aide: function (zone) { R.aidePoint(zone, 55); R.aideFigures(zone, ['segment', 'droite']); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
