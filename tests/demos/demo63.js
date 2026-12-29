/*
 * tests/demos/demo63.js — calculatrice sans la touche ÷, et brouillon, côte à côte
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
    id: 'demo63',
    titre: 'Calculatrice sans la division',
    questions: 5,
    modules: ['nombres'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['÷', 'fraction', 'inverse'], avec: ['²', '^'] },
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const a = alea.entier(-19, -11), b = alea.entier(11, 19), k = alea.entier(3, 9);
      return { a: a, b: b, c: a * k + (numero % 2 ? 0 : alea.un([-1, 1])), d: b * k };
    },
    egales: function (q) { return q.a * q.d === q.b * q.c; },
    verifier: function (q, r) { return !r ? 'vide' : (r === 'oui') === exo.egales(q) ? 'juste' : 'faux'; },
    solution: function (q) { return exo.egales(q) ? 'oui' : 'non'; },
    ecrire: function (n) { return n < 0 ? '−' + -n : String(n); },
    explication: function (q) { return '(' + exo.ecrire(q.a) + ') × ' + q.d + ' = ' + exo.ecrire(q.a * q.d) + ' et ' + q.b + ' × (' + exo.ecrire(q.c) + ') = ' + exo.ecrire(q.b * q.c) + '.'; },
    consigne: function (q) { return ['Calcule les produits en croix. Ces fractions sont-elles égales ? ', MEP.fraction(exo.ecrire(q.a), String(q.b)), ' et ', MEP.fraction(exo.ecrire(q.c), String(q.d))]; },
    saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']] },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.fraction('−2', '3'), ' et ', MEP.fraction('−4', '6'), ' sont égales, car (−2) × 6 = 3 × (−4).'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
