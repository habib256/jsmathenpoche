/*
 * 4N2s2ex9.js — « Egalité et produits en croix »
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
    id: '4N2s2ex9',
    titre: 'Égalité et produits en croix',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'], sans: ['÷'] },
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    // Les produits en croix sont égaux, ou différents de 1 seulement.
    tirer: function (numero, alea) {
      const R = function () { return alea.entier(2, 60); };
      const t = MEP.fractions.jusqua(function () { const a = R(), b = R(), c = R(); return [a, b, c, (b * c + alea.entier(-1, 1)) / a]; }, function (c) {
        const d = c[3];
        return d === Math.round(d) && d > 1 && d < 61 && c[0] % c[1] !== 0 && c[2] % d !== 0 && c[0] !== c[2] && c[1] !== d;
      });
      return { a: [t[0], t[1]], b: [t[2], t[3]] };
    },
    verifier: function (q, r) { return MEP.fractions4N2.croix.verifier(q, r); },
    solution: function (q) { return MEP.fractions4N2.croix.solution(q); },
    explication: function (q) { return MEP.fractions4N2.croix.explication(q); },
    consigne: function (q) { return MEP.fractions4N2.croix.consigne(q, 'Ces deux fractions sont-elles égales ? Tu peux calculer les produits en croix pour le savoir. La touche ÷ de la calculatrice a été enlevée !'); },
    saisie: function () { return MEP.fractions4N2.croix.saisie; },
    aide: function (zone) {
      MEP.fractions4N2.croix.aide(zone);
      zone.append(MEP.fractions.p('C’est la même méthode que pour savoir si un tableau est un tableau de proportionnalité : on multiplie les nombres deux par deux, en diagonale.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
