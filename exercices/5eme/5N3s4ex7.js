/*
 * 5N3s4ex7.js — « Ranger dans l’ordre (bis) »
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
    id: '5N3s4ex7',
    titre: 'Ranger dans l’ordre (bis)',
    questions: 5,
    essais: 2,
    modules: ['etiquettes', 'nombres', 'exercices/communs/5N3comparer'],
    remarques: { vide: function (q) { return MEP.comparer5.vide(q); }, incomplet: 'Réponse incomplète !' },
    messages: {
      ordre: 'Attention à l’ordre demandé ! Relis la consigne !',
      faux: function (q, r) { return MEP.comparer5.erreurs(q, r); }
    },
    tirer: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, x = c(), y = c(), z = c(), a = c();
      const l = [ // dans l'ordre demandé
        function () { const b = a + c(); return ['−' + a + ',' + x, '−' + a, '0', '+' + b + ',0' + y, '+' + b + ',' + x]; },
        function () { const b = alea.entier(2, 9); return ['−' + (a - 1) + ',99', '−' + a, '−' + a + ',0' + b, '−' + a + ',' + (b - 1) + '9', '−' + a + ',' + b]; },
        function () { const d = a + c(); return ['−' + d + ',' + x, '−' + d + ',0' + y, '−' + a + ',' + x + '0' + y, '−' + a + ',' + x, '−' + a]; },
        function () { const n = alea.entier(0, 98); return [n + 1 + ',' + x, '0', '−' + n + ',0' + x, '−' + n + ',' + x, '−' + n + ',' + x + '0' + y]; },
        function () { const n = '−' + alea.entier(0, 9) + ','; return [n + x + y + z, n + x + y, n + x + '0' + y, n + '0' + x + y, n + '00' + x]; }
      ][numero - 1]();
      return MEP.comparer5.question(numero, alea, l);
    },
    verifier: function (q, r) { return MEP.comparer5.verifierRang(q, r); },
    solution: function () { return MEP.comparer5.solutionRang; },
    explication: function (q) { return MEP.comparer5.expliquerRang(q); },
    consigne: function (q, champ) { return MEP.comparer5.consigneRang(q, champ); },
    saisie: function (q) { return MEP.comparer5.saisieRang(q); },
    exemples: function () { return MEP.comparer5.exemplesRang; },
    aide: function (zone) { MEP.comparer5.aideRang(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
