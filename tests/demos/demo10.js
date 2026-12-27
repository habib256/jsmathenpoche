/*
 * demo10.js — outils : tableau des décimaux et tableaux de conversion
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
    id: 'demo10',
    titre: 'Démonstration : tableaux de conversion',
    questions: 2,
    essais: 2,
    modules: ['champs', 'nombres'],
    outils: ['tableau-decimaux', 'conversion-longueurs', 'conversion-masses', 'conversion-capacites', 'conversion-aires', 'conversion-volumes'],
    remarques: { vide: 'Il faut écrire une réponse !' },
    tirer: function (numero, alea) { return { m: alea.entier(11, 99) }; },
    verifier: function (q, r) { return !r ? 'vide' : r === String(q.m * 100) ? 'juste' : 'faux'; },
    solution: function (q) { return String(q.m * 100); },
    explication: function () { return '1 m vaut 100 cm.'; },
    consigne: function (q) { return ['Convertis : ' + q.m + ' m = {reponse} cm.'].join(''); },
    saisie: { type: 'champs', max: 8 },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Écris le nombre dans le tableau de conversion des longueurs.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
