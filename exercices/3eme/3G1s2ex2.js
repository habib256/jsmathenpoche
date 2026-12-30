/*
 * 3G1s2ex2.js — « Écrire les rapports »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  const exo = {
    id: '3G1s2ex2',
    titre: 'Écrire les rapports',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !' },
    messages: { renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !' },
    // Question 1 : triangles emboîtés ; question 3 : triangles emboîtés, le grand nommé en premier ; questions 2, 4 et 5 : papillon.
    tirer: function (numero, alea) { return Object.assign({ grand: numero === 3 }, U().tirer(alea, numero !== 1 && numero !== 3)); },
    places: function () { return [{ genre: 'rapports', pose: H().PAIRES }]; },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); };
      return 'Les triangles ' + n('AIJ') + ' et ' + n('ABC') + ' ont le sommet ' + n('A') + ' en commun. Sur la droite (' + n('BI') + '), ' + n('AI') + ' correspond à ' + n('AB') + ' ; sur la droite (' + n('CJ') + '), ' + n('AJ') + ' correspond à ' + n('AC') + ' ; ' + n('IJ') + ' correspond à ' + n('BC') + ', sur les droites parallèles. On peut aussi renverser les trois quotients.';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, d = function (r) { return '(' + T.nom(q, r) + ')'; }, g = q.grand;
      return [T.p('Les droites ' + d(g ? 'IB' : 'BI') + ' et ' + d(g ? 'JC' : 'CJ') + ' sont sécantes en ' + T.nom(q, 'A') + '. Les droites ' + d(g ? 'BC' : 'IJ') + ' et ' + d(g ? 'IJ' : 'BC') + ' sont parallèles.'), T.p('D’après la propriété de Thalès :'), H().rapports(q, exo.places(q)[0], champ)];
    },
    figure: function (q, zone) { U().figure(q, zone); },
    aide: function (zone) { U().aide(zone, ['Repère d’abord le point où les deux droites se coupent : il est dans quatre des six longueurs. Les deux dernières longueurs sont sur les droites parallèles.', 'Dans chaque quotient, garde la même place pour les deux triangles : le premier toujours en haut, le second toujours en bas (ou l’inverse, trois fois).']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(U().pieges(exo.solution(q))); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
