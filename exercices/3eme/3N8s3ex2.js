/*
 * 3N8s3ex2.js — « Variations en géométrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.geometrie3N8; };

  const exo = {
    id: '3N8s3ex2',
    titre: 'Variations en géométrie',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true, // comme l'original
    modules: ['figure-dynamique', 'choix', 'repere', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1geometrie'],
    remarques: {
      vide: 'Il faut faire des relevés, puis choisir une réponse !', choix: 'Il faut choisir une réponse !', precision: 'Il faut être plus précis !',
      incomplet: function (q) { return 'Il faut prendre au moins quatre valeurs différentes ' + D().situation(q).valeurs + ' !'; }
    },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4, 5, 6]), alea.melange([7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) { return D().tirer(partie.serie[numero - 1], alea); },
    verifier: function (q, r) { return D().verifier(q, r); },
    solution: function (q) { return D().solution(q); },
    explication: function (q) { return D().explication(q); },
    consigne: function (q) { return D().consigne(q); },
    saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, D().description(q)), { type: 'choix', groupes: { nature: { etiquette: 'Nature de la fonction', choix: [['lineaire', 'fonction linéaire'], ['affine', 'fonction affine'], ['autre', 'fonction quelconque']] } } }]; },
    figure: function (q, zone, champ) { return D().figure(q, zone, champ); },
    aide: function (zone) { D().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
