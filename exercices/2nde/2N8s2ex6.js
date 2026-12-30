/*
 * 2N8s2ex6.js — « Retrouver connaissant l’image » : reprend 3N7s2ex6
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const exo = MEP.reprendre({
    id: '2N8s2ex6',
    titre: 'Retrouver connaissant l’image',
    copie_de: '3N7s2ex6',
    consigne: function (q, champ) {
      const m = F().ecrit(q.m, 1), f = '$' + q.f + '$';
      return F().blocs(['Voici la courbe représentative d’une fonction ' + f + ' définie sur l’intervalle [−5 ; 5].'].concat([['Retrouve un nombre ayant ' + m + ' pour image par ' + f + '. {reponse}', '(On donnera une valeur approchée à 0,1 près.)'], ['Combien de nombres ont ' + m + ' pour image par ' + f + ' ? {reponse}'],
        ['Complète : ' + m + ' est l’image de {nb} nombre(s) par ' + f + '.', '{zone:selon}', '(Donne ensuite ce ou ces nombres, avec des valeurs approchées à 0,1 près.)']][q.type - 1]), champ);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
