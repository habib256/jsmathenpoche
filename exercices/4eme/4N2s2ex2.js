/*
 * 4N2s2ex2.js — « Egalités ou pas ? »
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
    id: '4N2s2ex2',
    titre: 'Égalités ou pas ?',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Les produits en croix sont égaux, ou différents de 1 seulement.
    tirer: function (numero, alea) {
      const R = function () { return alea.entier(2, 101) * (numero > 5 ? alea.signe() : 1); }, A = Math.abs;
      const t = MEP.fractions.jusqua(function () { const e = R(), f = R(), g = R(); return [e, f, g, (f * g + alea.entier(-1, 1)) / e]; }, function (c) {
        const h = c[3];
        return h === Math.round(h) && A(h) > 1 && A(h) < 102 && A(c[0]) !== A(c[1]) && A(c[2]) !== A(h) && c[0] !== c[2] && c[0] !== h && c[1] !== c[2] && c[1] !== h;
      });
      return { a: [t[0], t[1]], b: [t[2], t[3]] };
    },
    verifier: function (q, r) { return MEP.fractions4N2.croix.verifier(q, r); },
    solution: function (q) { return MEP.fractions4N2.croix.solution(q); },
    explication: function (q) { return MEP.fractions4N2.croix.explication(q); },
    consigne: function (q) { return MEP.fractions4N2.croix.consigne(q, 'Les deux fractions sont-elles égales ? Tu peux calculer les produits en croix.'); },
    saisie: function () { return MEP.fractions4N2.croix.saisie; },
    aide: function (zone) { MEP.fractions4N2.croix.aide(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
