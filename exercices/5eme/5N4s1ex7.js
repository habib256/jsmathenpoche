/*
 * 5N4s1ex7.js — « Divisions à trous »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N4s1ex7',
    titre: 'Divisions à trous',
    essais: 2,
    modules: ['nombres', 'exercices/communs/5N4trous'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 3 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie la virgule et les espaces.', zeros: 'Supprime les zéros inutiles !' },
    // dividende ÷ ? = quotient (questions impaires) ou ? ÷ diviseur = quotient.
    tirer: function (numero, alea) {
      const N = MEP.trous5N4, dixieme = function () { return N.decimal(alea, 100, 1, 1); };
      const quotient = numero < 4 ? MEP.nb(alea.entier(2, 10)) : numero < 9 ? dixieme() : N.decimal(alea, 999, 1, 3);
      const diviseur = numero < 4 ? MEP.nb(alea.entier(2, 10)) : numero < 7 ? MEP.nb(alea.entier(2, 11)) : numero < 9 ? dixieme() : N.decimal(alea, 999, 1, 3);
      return { numero: numero, quotient: quotient.texte(), diviseur: diviseur.texte(), avant: numero % 2 === 0 };
    },
    dividende: function (q) { return MEP.nb(q.quotient).fois(q.diviseur); },
    cherche: function (q) { return q.avant ? exo.dividende(q) : MEP.nb(q.diviseur); },
    verifier: function (q, reponse) { return MEP.trous5N4.verifier(reponse, exo.cherche(q)); },
    solution: function (q) { return MEP.saisi(exo.cherche(q)); },
    autresJustes: function (q) { return MEP.trous5N4.collee(exo.cherche(q)); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Nombre manquant' },
    exemples: function (q) { return MEP.trous5N4.exemples(exo.cherche(q), q.avant ? q.quotient : exo.dividende(q).fois(q.quotient)); },
    consigne: function (q, champ) {
      return MEP.trous5N4.consigne('Complète l’égalité par le ' + (q.avant ? 'dividende' : 'diviseur') + ' manquant dans le quotient.', q.avant ? null : exo.dividende(q), '÷', q.avant ? q.diviseur : null, q.quotient, champ);
    },
    explication: function (q) {
      const r = exo.cherche(q).texte();
      return 'La réponse est ' + r + '. En effet : ' + (q.avant ? q.quotient + ' × ' + q.diviseur : exo.dividende(q).texte() + ' ÷ ' + q.quotient) + ' = ' + r + '.';
    },
    aide: function (zone) {
      MEP.trous5N4.aide(zone, 'Regarde d’abord la place du nombre manquant.', [
        ['? ÷ 12 = 7', ['On cherche le dividende. C’est le produit du quotient par le diviseur.', '7 × 12 = 84. On vérifie : 84 ÷ 12 = 7.']],
        ['84 ÷ ? = 12', ['On cherche le diviseur. C’est le nombre qui, multiplié par 12, donne 84.', '84 ÷ 12 = 7. On vérifie : 84 ÷ 7 = 12.']],
        ['? ÷ 102,4 = 4,5', ['La méthode est la même avec des nombres décimaux : 4,5 × 102,4 = 460,8.']]
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
