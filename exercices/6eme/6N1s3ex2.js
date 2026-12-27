/*
 * 6N1s3ex2.js — « Écrire sous forme décimale »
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
    id: '6N1s3ex2',
    titre: 'Écrire sous forme décimale',
    outils: ['tableau-decimaux'],
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.decimaux.tirerSomme(numero, alea); },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, MEP.decimaux.somme(q)); },
    solution: function (q) { return MEP.saisi(MEP.decimaux.somme(q)); },
    numerateur: function (q) { return MEP.decimaux.somme(q).fois(MEP.decimaux.puissance(q.zeros)).texte(); },
    explication: function (q) {
      const D = MEP.decimaux, p = D.puissance(q.zeros).texte();
      return p + ' a ' + D.avecZeros(q.zeros) + ' : le dernier chiffre de ' + exo.numerateur(q) + ' est au rang des ' + D.rang(-q.zeros) + '. Il faut ' + D.apresVirgule(q.zeros) + ' après la virgule : ' + D.somme(q).texte() + '.';
    },
    consigne: function (q, champ) {
      return ['L’écriture décimale de la fraction ', MEP.fraction(exo.numerateur(q), MEP.decimaux.puissance(q.zeros).texte()), ' est : ', champ('reponse')];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { const n = MEP.decimaux.somme(q); return MEP.decimaux.malEcrits(n).concat([[MEP.saisi(MEP.decimaux.decaler(n, 1)), 'faux'], [MEP.saisi(MEP.decimaux.decaler(n, -1)), 'faux']]); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, ['Exemple avec ', MEP.fraction(MEP.nb(120034).texte(), MEP.nb(1000).texte()), ' : c’est 120\u00a0034 millièmes.']), h('ol', {}, [
        '1\u00a0000 a trois zéros. Le dernier chiffre du numérateur, 4, est au rang des millièmes.',
        'Il faut donc trois chiffres après la virgule : 034.',
        'Les chiffres qui restent forment la partie entière : 120.'
      ].map(function (t) { return h('li', {}, t); })), MEP.decimaux.tableau([['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['1', '2', '0', '0', '3', '4'], 2),
      h('p', {}, ['L’écriture décimale est ', h('strong', {}, '120,034'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
