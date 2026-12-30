/*
 * 5N4s1ex5.js — « Soustractions à trous »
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
    id: '5N4s1ex5',
    titre: 'Soustractions à trous',
    essais: 2,
    modules: ['nombres', 'exercices/communs/5N4trous'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 4 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie la virgule et les espaces.', zeros: 'Supprime les zéros inutiles !' },
    // Questions impaires : depart − ? = resultat. Questions paires : ? − enleve = resultat.
    tirer: function (numero, alea) { return Object.assign(exo.tirage(numero, alea), { numero: numero }); },
    tirage: function (numero, alea) {
      const N = MEP.trous5N4, entier = numero < 5, max = entier ? 21 : 100, rang = entier ? 0 : 1;
      let a, b;
      if (numero % 2 === 0) {
        a = numero < 7 ? MEP.decimal(alea.entier(1, max), rang) : N.decimal(alea, 999, 1, 4);
        b = numero < 7 ? MEP.decimal(alea.entier(1, max), rang) : N.decimal(alea, 999, 1, 4);
        return { enleve: a.texte(), resultat: b.texte() };
      }
      if (numero < 7) {
        const r = alea.entier(1, max);
        return { depart: MEP.decimal(r + alea.entier(1, max), rang).texte(), resultat: MEP.decimal(r, rang).texte() };
      }
      do { a = N.decimal(alea, 999, 1, 4); b = N.decimal(alea, 999, 1, 4); } while (a.compare(b) <= 0);
      return { depart: a.texte(), resultat: b.texte() };
    },
    cherche: function (q) { return q.depart ? MEP.nb(q.depart).moins(q.resultat) : MEP.nb(q.enleve).plus(q.resultat); },
    verifier: function (q, reponse) { return MEP.trous5N4.verifier(reponse, exo.cherche(q)); },
    solution: function (q) { return MEP.saisi(exo.cherche(q)); },
    autresJustes: function (q) { return MEP.trous5N4.collee(exo.cherche(q)); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Nombre manquant' },
    exemples: function (q) {
      const a = MEP.nb(q.depart || q.enleve), ecart = a.moins(q.resultat);
      return MEP.trous5N4.exemples(exo.cherche(q), q.depart ? a.plus(q.resultat) : ecart.signe() > 0 ? ecart : exo.cherche(q));
    },
    consigne: function (q, champ) {
      return MEP.trous5N4.consigne('Complète l’égalité par le terme manquant de la différence.', q.depart || null, '−', q.enleve || null, q.resultat, champ);
    },
    explication: function (q) {
      const r = exo.cherche(q).texte();
      return 'La réponse est ' + r + '. En effet : ' + (q.depart ? q.depart + ' − ' + q.resultat : q.enleve + ' + ' + q.resultat) + ' = ' + r + '.';
    },
    aide: function (zone) {
      MEP.trous5N4.aide(zone, 'Regarde d’abord la place du nombre manquant.', [
        ['71 − ? = 64', ['On cherche le nombre à enlever à 71 pour obtenir 64 : c’est l’écart entre 71 et 64.', '71 − 64 = 7. On vérifie : 71 − 7 = 64.']],
        ['? − 42 = 35', ['On cherche le nombre qui, diminué de 42, donne 35 : il vaut 42 de plus que 35.', '35 + 42 = 77. On vérifie : 77 − 42 = 35.']],
        ['? − 104,3 = 26,82', ['La méthode est la même avec des nombres décimaux : 26,82 + 104,3 = 131,12.']]
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
