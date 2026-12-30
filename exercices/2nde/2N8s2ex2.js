/*
 * 2N8s2ex2.js — « Points de la courbe représentative » : reprend 3N7s2ex2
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
  const D = function () { return MEP.calculs2N8; };
  const exo = MEP.reprendre({
    id: '2N8s2ex2',
    titre: 'Points de la courbe représentative',
    copie_de: '3N7s2ex2',
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    consigne: function (q) {
      const d = q.points[q.numero - 1].map(function (n) { return F().ecrit(n, 1); }), f = '$' + q.f + '$';
      return F().blocs([D().definie(q), 'On sait que ' + ['$' + q.f + '(' + d[0] + ') = ' + d[1] + '$.', d[1] + ' est l’image de ' + d[0] + ' par ' + f + '.', d[0] + ' est un antécédent de ' + d[1] + ' par ' + f + '.'][q.tour - 1], 'Place le point correspondant dans le repère. (Les valeurs sont arrondies à 0,1 près.)']);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
