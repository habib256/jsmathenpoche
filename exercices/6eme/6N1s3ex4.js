/*
 * 6N1s3ex4.js — « Recomposition partie entière et décimale »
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
    id: '6N1s3ex4',
    titre: 'Recomposition partie entière et décimale',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.decimaux.tirerSomme(numero, alea); },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, MEP.decimaux.somme(q)); },
    solution: function (q) { return MEP.saisi(MEP.decimaux.somme(q)); },
    explication: function (q) {
      const D = MEP.decimaux, n = MEP.nb(q.num).texte();
      return ['La partie entière est ' + q.entier + '. ', MEP.fraction(n, D.puissance(q.zeros).texte()), ' = ' + MEP.decimal(q.num, q.zeros).texte() + ' : il faut ' + D.apresVirgule(q.zeros) + ' après la virgule. La somme est ' + D.somme(q).texte() + '.'];
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Complète avec un nombre décimal.'),
        h('p', {}, ['La somme ' + q.entier + ' + ', MEP.fraction(MEP.nb(q.num).texte(), MEP.decimaux.puissance(q.zeros).texte()), ' est égale à : ', champ('reponse')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) {
      const colle = q.entier + ',' + q.num; // zéros oubliés après la virgule
      return MEP.decimaux.malEcrits(MEP.decimaux.somme(q)).concat(String(q.num).length < q.zeros ? [[colle, 'faux']] : []);
    },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec 120 + ', MEP.fraction('34', MEP.nb(1000).texte()), ' :']), h('ol', {}, [
        'La partie entière est 120.',
        '1\u00a0000 a trois zéros : ce sont des millièmes, il faut trois chiffres après la virgule.',
        'Le dernier chiffre de 34 se place au rang des millièmes. On complète avec un zéro : 034.'
      ].map(function (t) { return h('li', {}, t); })), MEP.decimaux.tableau([['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['1', '2', '0', '0', '3', '4'], 2),
      h('p', {}, ['La somme est ', h('strong', {}, '120,034'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
