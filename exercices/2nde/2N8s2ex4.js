/*
 * 2N8s2ex4.js — « Tableau de valeurs (bis) » : reprend 3N7s2ex4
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
    id: '2N8s2ex4',
    titre: 'Tableau de valeurs (bis)',
    copie_de: '3N7s2ex4',
    modules: ['champs', 'repere', 'tableaux', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    consigne: function (q) {
      const c = q.couples[q.couples.length - 1].map(function (n) { return F().ecrit(n, 2); });
      const p = [null, '$f(X) = Y$', 'Y est l’image de X par $f$.', 'X est un antécédent de Y par $f$.', 'Le point de coordonnées (X ; Y) appartient à la courbe représentative de $f$.'][q.type];
      return F().blocs([D().definie(q), 'Complète le tableau de valeurs sachant que :', p.replace('X', c[0]).replace('Y', c[1]), '(Les valeurs sont arrondies à 0,01 près.)']);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
