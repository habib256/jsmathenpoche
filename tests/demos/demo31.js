/*
 * tests/demos/demo31.js — formules : puissance écrite dans un seul champ, comparée par MEP.comparerPuissance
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
    id: 'demo31',
    titre: 'Écrire une puissance',
    questions: 6,
    essais: 2,
    modules: ['formules', 'formules-reponses'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta puissance est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent !', calcul: 'Effectue le calcul de l’exposant !' },
    messages: {
      parentheses: function (q) { return 'Attention aux parenthèses : dans ton écriture, seul ' + -q.a + ' est à la puissance !'; },
      echange: 'Tu as échangé la base et l’exposant !', valeur: 'C’est la bonne valeur, mais il faut une puissance !', egale: 'Ta puissance est égale, mais ce n’est pas celle du produit !',
      signe: 'Vérifie le signe de l’exposant !', exposant: 'Compte bien les facteurs !', base: 'Regarde bien le facteur qui se répète !'
    },
    tirer: function (numero, alea) { return { a: numero % 2 ? alea.entier(2, 9) : -alea.entier(2, 9), n: alea.entier(4, 6) }; },
    base: function (q) { return q.a < 0 ? '(−' + -q.a + ')' : String(q.a); },
    verifier: function (q, r) { return MEP.comparerPuissance(r, exo.solution(q)); },
    solution: function (q) { return exo.base(q) + '^(' + q.n + ')'; },
    explication: function (q) { return ['Il y a ' + q.n + ' facteurs égaux à ', MEP.formule(exo.base(q)), ' : ', MEP.formule(exo.solution(q)), '.']; },
    consigne: function (q) { return ['Écris sous la forme d’une puissance : ', MEP.formule(Array(q.n).fill(exo.base(q)).join('×') + ' =')]; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat('−', '(', [['^(', 'xⁿ', 'exposant'], [')', ')', 'fermer la parenthèse, finir l’exposant']]), max: 10, curseur: true,
      montrer: function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); } },
    autresJustes: function (q) { return [exo.base(q) + '^' + q.n]; },
    exemples: function (q) {
      const s = exo.solution(q), l = [[exo.base(q) + '^' + q.n, 'juste'], [exo.base(q) + '^(' + (q.n + 1) + ')', 'exposant'], [exo.base(q) + '^(−' + q.n + ')', 'signe'], [exo.base(q) + '^(1+' + (q.n - 1) + ')', 'calcul'], [s.slice(0, -1), 'parenthese'],
        [s + '−', 'ecriture'], [exo.base(q) + '−−1', 'signes'], [String(BigInt(q.a) ** BigInt(q.n)).replace('-', '−'), 'valeur'], ['11^(' + q.n + ')', 'base']];
      if (q.a < 0) l.push(['−' + -q.a + '^(' + q.n + ')', 'parentheses']);
      if (q.a === 2 && q.n === 6) l.push(['4^(3)', 'egale']);
      if (q.a > 0 && q.a !== q.n && !(q.a === 2 && q.n === 4)) l.push([q.n + '^(' + q.a + ')', 'echange']);
      return l.filter(function (c) { return c[1] !== 'juste'; });
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('(−7)×(−7)×(−7) = (−7)^(3)'), '. Mais ', MEP.formule('−7^(3) = −7×7×7'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
