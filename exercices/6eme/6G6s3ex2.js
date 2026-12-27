/*
 * 6G6s3ex2.js — « Construction au rapporteur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s3ex2',
      titre: 'Construction au rapporteur',
      messages: { sommet: 'Faux ! La bissectrice passe par le sommet de l’angle.', faux: 'Faux, il faut être plus précis que ça !' },
      tirer: function (numero, alea) { return MEP.g6.tirerAngle(alea, numero < 3 ? 'oeil' : 'rapporteur'); },
      consigne: function (q) { return q.moyen === 'oeil' ? 'Trace « au jugé », sans rapporteur, la bissectrice de l’angle.' : 'À l’aide du rapporteur, trace la bissectrice de l’angle.'; },
      aide: function (zone) {
        MEP.g6.aideBissectrice(zone, ['Au jugé : cherche la droite le long de laquelle l’angle se plie, un côté sur l’autre.', 'Avec le rapporteur : mesure l’angle. Ici, il mesure 60°.', 'Divise par 2. La moitié de 60° est 30° : marque un point devant cette graduation.', 'Trace la droite qui passe par le sommet et par ce point.']);
      }
    };
    return Object.assign(exo, MEP.g6.exerciceBissectrice(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
