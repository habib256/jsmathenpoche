/*
 * 5N3s4ex6.js — « Ranger dans l’ordre »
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
    id: '5N3s4ex6',
    titre: 'Ranger dans l’ordre',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'nombres', 'exercices/communs/5N3comparer'],
    remarques: { vide: function (q) { return MEP.comparer5.vide(q); }, incomplet: 'Réponse incomplète !' },
    messages: {
      ordre: 'Attention à l’ordre demandé ! Relis la consigne !',
      faux: function (q, r) { return MEP.comparer5.erreurs(q, r); }
    },
    tirer: function (numero, alea) {
      const l = [ // dans l'ordre demandé
        function () { const a = alea.entier(1, 9), b = a + alea.entier(1, 9); return ['−' + (a + 3), '−' + a, '0', '+' + b, '+' + (b + 3)]; },
        function () { const a = alea.entier(10, 18); return ['0', '−' + (a - 9), '−' + (a - 6), '−' + (a - 3), '−' + (a - 1)]; },
        function () { const a = alea.entier(12, 21); return [1, 3, 6, 9, 11].map(function (d) { return '−' + (a - d); }); },
        function () { const a = alea.entier(40, 138); return [String(a + 1), '0', '−' + (a - 39), '−' + (a - 15), '−' + a]; },
        function () { const a = alea.entier(11, 20); return [10, 8, 5, 3, 1].map(function (k) { return '−' + a * k; }); }
      ][numero - 1]();
      return MEP.comparer5.question(numero, alea, l);
    },
    verifier: function (q, r) { return MEP.comparer5.verifierRang(q, r); },
    solution: function () { return MEP.comparer5.solutionRang; },
    explication: function (q) { return MEP.comparer5.expliquerRang(q); },
    consigne: function (q, champ) { return MEP.comparer5.consigneRang(q, champ); },
    saisie: function (q) { return MEP.comparer5.saisieRang(q); },
    exemples: function () { return MEP.comparer5.exemplesRang; },
    aide: function (zone) { MEP.comparer5.aideRang(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
