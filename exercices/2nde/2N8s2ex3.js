/*
 * 2N8s2ex3.js — « Tableau de valeurs » : reprend 3N7s2ex3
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
    id: '2N8s2ex3',
    titre: 'Tableau de valeurs',
    copie_de: '3N7s2ex3',
    essais: 2,
    modules: ['champs', 'repere', 'tableaux', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    consigne: function (q, champ) {
      // Rang de la valeur demandée (0 : x ; 1 : image), puis phrase, comme dans 3N7s2ex3
      const c = q.couples[q.rang].map(function (n) { return F().ecrit(n, 2); }), courbe = 'Le point de coordonnées (X ; Y) appartient à la courbe représentative de $f$.';
      const p = [null, [0, '$f(X) = Y$'], [1, '$f(X) = Y$'], [0, 'Y est l’image de X par $f$.'], [1, 'Y est l’image de X par $f$.'], [1, 'X est un antécédent de Y par $f$.'], [0, 'X est un antécédent de Y par $f$.'], [1, courbe], [0, courbe]][q.type];
      c[p[0]] = '{reponse}';
      return F().blocs([D().definie(q), 'À l’aide du tableau de valeurs de $f$, complète : ', p[1].replace('X', c[0]).replace('Y', c[1]), '(Les valeurs sont arrondies à 0,01 près.)'], champ);
    }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
