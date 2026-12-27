/*
 * 6G6s3ex3.js — « Construction au compas »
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
      id: '6G6s3ex3',
      titre: 'Construction au compas',
      messages: { sommet: 'Faux ! La bissectrice passe par le sommet de l’angle.', compas: 'Tu n’as pas utilisé le compas correctement !', faux: 'Faux, il faut être plus précis que ça !' },
      tirer: function (numero, alea) { return Object.assign(MEP.g6.tirerAngle(alea, numero === 1 ? 'choix' : 'compas'), { axe: numero === 5 }); },
      consigne: function (q) { return q.moyen === 'choix' ? 'Avec le compas ou le rapporteur, trace la bissectrice de l’angle.' : 'Avec le compas, trace ' + (q.axe ? 'l’axe de symétrie de la figure.' : 'la bissectrice de l’angle.') + ' Laisse tes arcs : ils montrent ta construction.'; },
      aide: function (zone) {
        MEP.g6.aideBissectrice(zone, ['Pointe sur le sommet et trace un arc qui coupe les deux côtés.', 'Pointe sur chacun de ces deux points et trace deux arcs de même écartement, qui se croisent.', 'Trace la droite qui passe par le sommet et par le croisement.', 'La bissectrice d’un angle est aussi son axe de symétrie.'], true);
      }
    };
    return Object.assign(exo, MEP.g6.exerciceBissectrice(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
