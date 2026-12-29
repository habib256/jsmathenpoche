/*
 * tests/demos/demo32.js — formules : lignes alignées, champs sous les racines
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = ['c', 'b1', 'a', 'b2'];
  const exo = {
    id: 'demo32',
    titre: 'Simplifier une racine carrée',
    questions: 5,
    essais: 2,
    modules: ['formules'],
    remarques: { vide: 'Il faut compléter les égalités !', incomplet: 'Réponse incomplète !' },
    tirer: function (numero, alea) { return { a: alea.entier(2, 9), b: alea.un([2, 3, 5, 6, 7, 10]) }; },
    verifier: function (q, r) {
      const vides = NOMS.filter(function (n) { return !r[n]; }).length, s = exo.solution(q);
      return vides === 4 ? 'vide' : vides ? 'incomplet' : NOMS.every(function (n) { return r[n] === s[n]; }) ? 'juste' : 'faux';
    },
    solution: function (q) { return { c: String(q.a), b1: String(q.b), a: String(q.a), b2: String(q.b) }; },
    fautes: function (q, r) { const s = exo.solution(q); return NOMS.filter(function (n) { return r[n] !== s[n]; }); },
    explication: function (q) { return ['Le plus grand carré est ', MEP.formule(q.a * q.a + ' = ' + q.a + '²'), ', donc ', MEP.formule('√(' + q.a * q.a * q.b + ') = ' + q.a + '√(' + q.b + ')'), '.']; },
    consigne: function (q, champ) {
      return ['Écris sous la forme ', MEP.formule('a√(b)'), ', avec ', MEP.formule('b'), ' le plus petit possible.',
        MEP.lignesFormules([['A', '√(' + q.a * q.a * q.b + ')'], ['', '√({c}²×{b1})', 'plus grand carré'], ['', '{a}√({b2})', 'écriture simple']], champ)];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, champs: { c: { etiquette: 'Nombre au carré' }, b1: { etiquette: 'Autre facteur sous la racine' }, a: { etiquette: 'Facteur devant la racine' }, b2: { etiquette: 'Nombre sous la racine' } } },
    exemples: function (q) { return [[{ c: String(q.a), b1: '', a: '', b2: '' }, 'incomplet']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Cherche le plus grand carré qui divise le nombre. Exemple :'), MEP.lignesFormules([['A', '√(363)'], ['', '√(11²×3)'], ['', '√(11²)×√(3)'], ['', '11√(3)']])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
