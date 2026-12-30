/*
 * 5N4s1ex6.js — « Multiplications à trous »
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
    id: '5N4s1ex6',
    titre: 'Multiplications à trous',
    essais: 2,
    modules: ['nombres', 'exercices/communs/5N4trous'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 3 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie la virgule et les espaces.', zeros: 'Supprime les zéros inutiles !' },
    // connu × ? = produit (questions impaires) ou ? × connu = produit.
    tirer: function (numero, alea) {
      const N = MEP.trous5N4, petit = function () { return MEP.nb(alea.entier(2, 11)); }, dixieme = function () { return N.decimal(alea, 100, 1, 1); };
      const connu = numero < 4 ? petit() : numero < 9 ? dixieme() : N.decimal(alea, 999, 1, 3);
      const cherche = numero < 7 ? petit() : numero < 9 ? dixieme() : N.decimal(alea, 999, 1, 3);
      return { numero: numero, connu: connu.texte(), cherche: cherche.texte(), avant: numero % 2 === 0 };
    },
    produit: function (q) { return MEP.nb(q.connu).fois(q.cherche); },
    cherche: function (q) { return MEP.nb(q.cherche); },
    verifier: function (q, reponse) { return MEP.trous5N4.verifier(reponse, exo.cherche(q)); },
    solution: function (q) { return MEP.saisi(exo.cherche(q)); },
    autresJustes: function (q) { return MEP.trous5N4.collee(exo.cherche(q)); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Nombre manquant' },
    exemples: function (q) { return MEP.trous5N4.exemples(q.cherche, exo.produit(q).fois(q.connu)); },
    consigne: function (q, champ) {
      return MEP.trous5N4.consigne('Complète l’égalité par le facteur manquant du produit.', q.avant ? null : q.connu, '×', q.avant ? q.connu : null, exo.produit(q), champ);
    },
    explication: function (q) { return 'La réponse est ' + q.cherche + '. En effet : ' + exo.produit(q).texte() + ' ÷ ' + q.connu + ' = ' + q.cherche + '.'; },
    aide: function (zone) {
      const grand = MEP.nb('1306,25').texte();
      MEP.trous5N4.aide(zone, 'Pour trouver un facteur manquant dans un produit, on fait une division.', [
        ['12 × ? = 84', ['On cherche le nombre qui, multiplié par 12, donne 84.', '84 ÷ 12 = 7. On vérifie : 12 × 7 = 84.']],
        ['? × 104,5 = ' + grand, ['On peut changer l’ordre des facteurs d’un produit : la méthode est la même.', grand + ' ÷ 104,5 = 12,5. On vérifie : 12,5 × 104,5 = ' + grand + '.']]
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
