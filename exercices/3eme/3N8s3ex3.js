/*
 * 3N8s3ex3.js — « Image par une fonction affine »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s3ex3',
    titre: 'Image par une fonction affine',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    get remarques() { return D().remarques({ vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !' }); },
    messages: { faux: function (q, r) { return D().erreurs(exo.fautes(q, r).length); } },
    preparer: function (alea) { return D().formes(alea); },
    tirer: function (numero, alea, partie) { return D().tirerImage(numero, alea, partie, true); },
    verifier: function (q, r) { return D().verifier(D().attenduImage(q), r); },
    solution: function (q) { return D().solution(D().attenduImage(q)); },
    fautes: function (q, r) { return D().fautes(D().attenduImage(q), r); },
    exemples: function (q) { return D().exemplesImage(q); },
    explication: function (q) { return D().explicationImage(q); },
    consigne: function (q, champ) { return D().consigneImage(q, champ); },
    saisie: function (q) { return D().champs(Object.keys(D().attenduImage(q))); },
    figure: function (q, zone) { return D().lecture(zone, q, [['point', q.n, q.y], ['pointilles', q.n, q.y, { valeurs: true }]]); },
    aide: function (zone) { D().aideImage(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
