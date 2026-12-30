/*
 * 2G3s4ex2.js — « Somme de vecteurs (assisté) »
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
    return S.parFleche({
      id: '2G3s4ex2',
      titre: 'Somme de vecteurs (assisté)',
      papier: 'blanc', copies: true,
      tirer: function (numero, alea) { return Object.assign(S.tirerDeux(alea, numero === 7 ? { genre: 'colineaires', k: 0.8 } : numero === 9 ? { genre: 'colineaires', k: -1.5 } : { genre: 'libre' }), { numero: numero, O: alea.un('ABCDEFGHIJ'.split('')) }); },
      messages: { origine: function (q) { return 'Le vecteur est correct, mais son origine doit être ' + q.O + ' !'; } },
      consigne: function (q) { return V.ps(['Dessine le représentant d’origine ' + q.O + ' de la somme des deux vecteurs $vec(u)$ et $vec(v)$ représentés.', 'Les boutons « Copie de » te donnent des copies des deux vecteurs : fais-les glisser où tu veux.']); },
      exemples: function (q) { const a = S.plus(q.o, [0.5, 0]); return [[{ vecteur: a.join(';') + ' ' + S.plus(a, S.somme(q)).join(';') }, 'origine']]; },
      explication: function (q) { return S.expliquerSomme(q); },
      aide: function (zone) {
        S.aideSomme(zone);
        V.puces(zone, ['Ajoute une copie du premier vecteur et amène son origine sur le point demandé.', 'Ajoute une copie du second et amène son origine au bout de la première copie.', 'Trace la somme : du point demandé jusqu’au bout de la seconde copie.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4sommes'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
