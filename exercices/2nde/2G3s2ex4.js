/*
 * 2G3s2ex4.js — « Vecteurs égaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const V = MEP.vecteurs2G3;
    return V.comparaison({
      id: '2G3s2ex4',
      titre: 'Vecteurs égaux',
      tirer: function (numero, alea) { return { P: V.tirerDeplacements(numero, alea, { dx: [5, 10], dy: [2, 4] }) }; },
      noms: function () { return ['de $vec(u)$', 'de $vec(v)$']; },
      phrases: function () { return { avant: ['Compare les vecteurs $vec(u)$ et $vec(v)$.'], dir: 'Ils ont la même direction : {dir}', long: 'Ils ont la même longueur : {long}', sens: 'Ils ont le même sens : {sens}' }; },
      fin: function (q, a) { return a.dir && a.long && a.sens ? 'Même direction, même longueur et même sens : $vec(u) = vec(v)$.' : 'Les vecteurs $vec(u)$ et $vec(v)$ ne sont pas égaux : il faudrait la même direction, la même longueur et le même sens.'; },
      dessin: function (q) {
        const P = {};
        q.P.forEach(function (p, i) { P['ABCD'[i]] = [28 * p[0], 28 * p[1]]; });
        return { P: P, montrer: [], taille: [728, 252], fond: V.quadrille(26, 9, 28), fleches: ['AB', 'CD'], teintes: [0, 1], noms: ['u', 'v'], cotes: [1, 1], titre: 'Deux vecteurs u et v sur un quadrillage' };
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
