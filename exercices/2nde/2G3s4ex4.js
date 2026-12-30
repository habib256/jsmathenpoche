/*
 * 2G3s4ex4.js — « Somme de deux vecteurs (compas) »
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
    const S = MEP.sommes2G3, V = MEP.vecteurs2G3;
    return S.tracer({
      id: '2G3s4ex4',
      titre: 'Somme de deux vecteurs (compas)',
      questions: 5,
      tirer: function (numero, alea) {
        const genre = [null, { genre: 'origine' }, { genre: 'origine' }, { genre: 'colineaires', k: 0.8 }, { genre: 'bout' }, { genre: 'colineaires', k: -1.5 }][numero];
        const q = S.decaler(S.tirerDeux(alea, Object.assign({ compas: true }, genre)), [0, 2]);
        return Object.assign(q, { numero: numero, O: alea.un('ABCDEFGHIJ'.split('')) });
      },
      aide: function (zone) { S.aideSomme(zone); S.aideCompas(zone); V.dire(zone, 'Si le point donné est déjà l’origine de l’un des vecteurs, il ne reste que l’autre à reporter.'); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
