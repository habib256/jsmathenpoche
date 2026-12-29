/*
 * tests/demos/demo18.js — touches à libellé propre et formule mise en forme pendant la frappe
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
    id: 'demo18',
    titre: 'Touches et formules',
    questions: 5,
    essais: 2,
    modules: ['formules'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton calcul est mal écrit !' },
    tirer: function (numero, alea) { return { a: alea.entier(2, 9), n: alea.entier(4, 9) }; },
    verifier: function (q, r) { return !r ? 'vide' : MEP.lireFormule(r).code ? 'ecriture' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.a + '^(' + q.n + ')'; },
    explication: function (q) { return ['La réponse est ', MEP.formule(q.a + '^(' + q.n + ')'), '.']; },
    consigne: function (q) { return 'Écris le produit de ' + q.n + ' facteurs égaux à ' + q.a + ' sous la forme d’une puissance : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat([['^(', 'xⁿ', 'exposant'], ')']), max: 8, curseur: true, montrer: function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); } },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : 5 × 5 × 5 s’écrit ', MEP.formule('5^(3)'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
