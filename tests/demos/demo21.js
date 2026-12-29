/*
 * tests/demos/demo21.js — nombre dont l’élève choisit la forme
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
    id: 'demo21',
    titre: 'Forme au choix',
    questions: 6,
    essais: 2,
    modules: ['formules'],
    remarques: { vide: 'Il faut choisir une forme, puis donner une réponse !', incomplet: 'Réponse incomplète !', zero: 'On ne divise pas par 0 !' },
    messages: { non_simplifie: 'La fraction n’est pas simplifiée !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero === 3) return { genre: 'racine', a: alea.entier(2, 5), b: alea.un([2, 3, 5, 7]) };
      if (numero === 4) return { genre: 'puissance', a: 10, n: alea.entier(2, 6) };
      if (numero === 5) return { genre: 'pi', n: alea.un([2, 4, 5, 7, 8]) };
      let f;
      do f = [alea.entier(1, 9), alea.un([2, 3, 5, 7])]; while (f[0] % f[1] === 0);
      return { genre: 'fraction', s: numero % 2 ? '−' : '', num: f[0], den: f[1] };
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      if (q.genre !== 'fraction') return r === exo.solution(q) || exo.autresJustes(q).indexOf(r) >= 0 ? 'juste' : 'faux';
      const f = MEP.rangerForme(r, ['fraction', 'signe-fraction']);
      if (!f) return r === MEP.fractionEnDecimal(exo.solution(q)) ? 'juste' : 'faux';
      const nombre = function (t) { return Number(t.replace('−', '-')); }, v = f.valeurs, n = nombre(v.num) * (v.s === '−' ? -1 : 1), d = nombre(v.den);
      if (!d) return 'zero';
      if (n * q.den !== d * q.num * (q.s ? -1 : 1)) return 'faux';
      return Math.abs(d) === q.den ? 'juste' : 'non_simplifie';
    },
    solution: function (q) {
      return q.genre === 'racine' ? q.a + '√' + q.b : q.genre === 'puissance' ? '10^(−' + q.n + ')' : q.genre === 'pi' ? '(' + q.n + 'π)/3' : q.s + q.num + '/' + q.den;
    },
    autresJustes: function (q) {
      if (q.genre === 'puissance') return ['1/' + Math.pow(10, q.n)];
      if (q.genre !== 'fraction') return [];
      const d = MEP.fractionEnDecimal(exo.solution(q));
      return [q.s ? '−(' + q.num + '/' + q.den + ')' : '−' + q.num + '/(−' + q.den + ')'].concat(d || []);
    },
    exemples: function (q) { return q.genre === 'fraction' ? [[q.s + 2 * q.num + '/' + 2 * q.den, 'non_simplifie'], [q.num + '/…', 'incomplet'], [q.num + '/0', 'zero'], ['0,3', 'faux']] : []; },
    explication: function (q) { return ['La réponse est ', MEP.formule(exo.solution(q)), '.']; },
    consigne: function (q, champ) {
      const x = q.genre === 'racine' ? '√(' + q.a * q.a * q.b + ')' : q.genre === 'puissance' ? '1/(10^(' + q.n + '))' : q.genre === 'pi' ? '(' + 2 * q.n + 'π)/6' : (q.s + 3 * q.num) + '/' + 3 * q.den;
      return ['Écris plus simplement ', MEP.formule(x), ' : ', champ('reponse')];
    },
    saisie: { type: 'deroulement:forme', formes: function (q) {
      return q.genre === 'racine' ? ['entier', 'radical'] : q.genre === 'puissance' ? ['fraction', 'puissance'] : q.genre === 'pi' ? ['pi', 'pi-fraction'] : ['decimal', 'fraction', 'signe-fraction'];
    } },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('6/8'), ' = ', MEP.formule('3/4'), ' = 0,75. Un tiers n’a pas d’écriture décimale exacte.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
