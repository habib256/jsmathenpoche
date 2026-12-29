/*
 * tests/demos/demo130.js — équation du premier degré résolue pas à pas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo130',
    titre: 'Résoudre une équation pas à pas',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut écrire au moins une ligne !', ecriture: 'Une ligne est mal écrite !', inacheve: 'C’est juste, continue jusqu’à la solution !' },
    messages: { faux: 'Faux !', non_equivalente: function (q, r) { return 'Faux ! La ligne ' + (MEP.verifierPas(r, q.e).ligne + 1) + ' n’a pas la même solution que l’équation.'; } },
    tirer: function (numero, alea) {
      const x = alea.entier(1, 9) * alea.signe(), a = alea.entier(3, 9), c = numero < 3 ? 0 : alea.entier(1, a - 1), b = alea.entier(1, 20) * alea.signe();
      return { e: MEP.developper(a + 'x+(' + M(b) + ')') + ' = ' + (c ? MEP.developper(c + 'x+(' + M((a - c) * x + b) + ')') : M(a * x + b)) };
    },
    consigne: function () { return ['Résous cette équation. Écris une ligne par étape, jusqu’à « x = … ».']; },
    saisie: { type: 'equations:pas', equation: function (q) { return q.e; } },
    verifier: function (q, r) { return MEP.verifierPas(r, q.e).code; },
    fautes: function (q, r) { return MEP.fautesPas(r, q.e); },
    solution: function (q) { return { pas: MEP.solutionPas(q.e) }; },
    explication: function (q) { return 'La solution est ' + MEP.resoudre(q.e).valeur + '.'; },
    exemples: function (q) { return [[{ pas: 'x = ' }, 'ecriture'], [{ pas: MEP.solutionPas(q.e).split(' ; ')[0] }, 'inacheve']]; },
    autresJustes: function (q) { return [{ pas: 'x = ' + MEP.resoudre(q.e).valeur }]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'On fait la même opération sur les deux membres. Exemple :'), MEP.expliquerPas('4x−3 = 2x+7')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
