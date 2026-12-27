/*
 * 6N1s4ex1.js — « L’entier qui suit ou qui précède »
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
    id: '6N1s4ex1',
    titre: 'L’entier qui suit ou qui précède',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      decimal: 'La réponse doit être un nombre ENTIER !',
      confusion: 'Tu confonds « suit » et « précède » !',
      faux: 'Faux !'
    },
    tirer: function (numero, alea) {
      const q = MEP.decimaux.tirerEncadre(numero, alea, 0);
      q.suit = numero % 2 === 1; // une question sur deux
      return q;
    },
    reponse: function (q, autre) { return q.entier + (q.suit !== !!autre ? 1 : 0); },
    verifier: function (q, reponse) {
      const code = MEP.decimaux.lireEntier(reponse);
      if (code) return code;
      const n = MEP.nb(reponse);
      return n.egale(exo.reponse(q)) ? 'juste' : n.egale(exo.reponse(q, true)) ? 'confusion' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.reponse(q)); },
    explication: function (q) {
      return MEP.nb(q.nombre).texte() + ' est compris entre ' + q.entier + ' et ' + (q.entier + 1) + '. L’entier qui le ' + (q.suit ? 'suit' : 'précède') + ' est ' + exo.reponse(q) + '.';
    },
    consigne: function (q, champ) {
      return ['L’entier qui ', MEP.html('u', {}, q.suit ? 'suit' : 'précède'), ' le nombre ' + MEP.nb(q.nombre).texte() + ' est : ', champ('reponse')];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10 },
    exemples: function (q) {
      const s = exo.reponse(q);
      return [[MEP.saisi(exo.reponse(q, true)), 'confusion'], [s + ',5', 'decimal'], ['0' + s, String(s).length > 2 ? 'ecriture' : 'zeros'], ['1234', 'ecriture'], ['5,', 'ecriture'], [String(s + 2), 'faux']];
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'La réponse est un nombre entier : elle s’écrit sans virgule.'), h('p', {}, 'On n’écrit pas de zéro inutile au début : 58, et non 058.'),
        h('p', {}, 'À partir de 1\u00a0000, on laisse un espace entre les groupes de trois chiffres.'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', h('strong', {}, '249,604'), ' :']), h('ul', {}, [
        'Sa partie entière est 249. Le nombre est un peu plus grand que 249, et plus petit que 250.',
        'L’entier qui précède vient juste avant : c’est la partie entière, 249.',
        'L’entier qui suit vient juste après : c’est 249 + 1 = 250.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, '249 < 249,604 < 250'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
