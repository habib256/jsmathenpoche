/*
 * tests/demos/demo34.js — formules : systèmes, fractions empilées et puissances dans des choix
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
    id: 'demo34',
    titre: 'Systèmes et fractions à étages',
    questions: 6,
    essais: 2,
    modules: ['formules', 'champs', 'choix'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !' },
    tirer: function (numero, alea) {
      if (numero % 2) {
        const x = alea.entier(1, 9), y = alea.entier(1, 9), a = alea.entier(2, 5), b = alea.entier(2, 5);
        return { x: x, y: y, lignes: [a + 'x+' + b + 'y = ' + (a * x + b * y), 'x−y = ' + String(x - y).replace('-', '−')] };
      }
      const n = alea.parmi(3, [2, 3, 5, 7, 11]);
      return { n: n, ordre: alea.melange(['a', 'b', 'c']) };
    },
    verifier: function (q, r) {
      if (q.n) return r ? r === 'a' ? 'juste' : 'faux' : 'vide';
      return !r.x && !r.y ? 'vide' : !r.x || !r.y ? 'incomplet' : r.x === String(q.x) && r.y === String(q.y) ? 'juste' : 'faux';
    },
    solution: function (q) { return q.n ? 'a' : { x: String(q.x), y: String(q.y) }; },
    explication: function (q) { return q.n ? 'Le trait principal, le plus long, est en face du signe =.' : ['La solution du système est ', MEP.systeme(['x = ' + q.x, 'y = ' + q.y]), '.']; },
    consigne: function (q, champ) {
      if (q.n) return ['Quelle écriture est égale à ', MEP.formule('A = (' + q.n[0] + '÷' + q.n[1] + ')÷' + q.n[2]), ' ?'];
      return ['Résous le système ', MEP.systeme(q.lignes), MEP.html('p', {}, ['Solution : ', MEP.systeme(['x = {x}', 'y = {y}'], champ)])];
    },
    saisie: function (q) {
      if (!q.n) return { type: 'champs', champs: { x: { max: 2 }, y: { max: 2 } } };
      const n = q.n, t = { a: '(' + n[0] + '/' + n[1] + ')/' + n[2], b: n[0] + '/((' + n[1] + '/' + n[2] + '))', c: '((' + n[0] + ')/(' + n[1] + '))^(' + n[2] + ')' };
      return { type: 'choix', choix: q.ordre.map(function (c) { return [c, MEP.formule('A = ' + t[c])]; }) };
    },
    exemples: function (q) { return q.n ? [] : [[{ x: '1', y: '' }, 'incomplet']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('(1/2)/3 = 1/6'), ', mais ', MEP.formule('1/((2/3)) = 3/2'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
