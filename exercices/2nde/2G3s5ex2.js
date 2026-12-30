/*
 * 2G3s5ex2.js — « Somme de vecteurs (papier pointé) »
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
      id: '2G3s5ex2',
      titre: 'Somme de vecteurs (papier pointé)',
      questions: 5,
      tirer: function (numero, alea) { return Object.assign(S.tirerTrois(alea, { meme: numero === 5 }), { numero: numero, grille: true, O: alea.un('ABCDEFGHIJ'.split('')) }); },
      aide: function (zone) {
        S.aideSomme(zone, { trois: true });
        S.aideCarreaux(zone);
        V.puces(zone, ['On peut aussi ajouter les chemins : d’abord les carreaux à l’horizontale, puis les carreaux à la verticale.', 'Exemple : 3 vers la droite, puis 5 vers la gauche, cela fait 2 vers la gauche.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
