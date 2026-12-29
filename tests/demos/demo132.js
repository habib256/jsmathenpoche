/*
 * tests/demos/demo132.js — nombre de solutions, puis solutions d’une équation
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
    id: 'demo132',
    titre: 'Donner les solutions',
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut répondre !', incomplet: 'Il manque une solution !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !', non_simplifie: 'Simplifie tes résultats !', denominateur: 'Écris un dénominateur positif !' },
    messages: { faux: 'Faux !', nombre: 'Ce n’est pas le bon nombre de solutions !', manque: 'Ta solution est juste, mais il en manque une !', double: 'Tu as écrit deux fois la même solution !', une_fausse: 'Une solution est juste, l’autre est fausse !' },
    tirer: function (numero, alea) {
      const a = alea.entier(2, 5), b = alea.entier(1, 9) * alea.signe(), c = alea.entier(1, 9);
      if (numero === 3) return { e: '(x−' + c + ')² = 0', s: [String(c)] };
      if (numero === 5) return { e: 'x² = −' + c, s: [] };
      return { e: '(' + a + 'x+' + (b < 0 ? '(' + M(b) + ')' : b) + ')(x+' + c + ') = 0', s: [MEP.resoudre(a + 'x+(' + M(b) + ') = 0').valeur, M(-c)].filter(function (v, i, l) { return l.indexOf(v) === i; }) };
    },
    consigne: function (q, champ) { return ['Résous l’équation : ', MEP.formule(q.e.replace(/\+\(−(\d+)\)/, '−$1')), champ('solutions')]; },
    saisie: { type: 'equations:solutions', max: 2 },
    verifier: function (q, r) { return MEP.comparerSolutions(r, q.s); },
    fautes: function (q, r) { return MEP.fautesSolutions(r, q.s); },
    solution: function (q) { return { nombre: String(q.s.length), s1: q.s[0] || '', s2: q.s[1] || '' }; },
    explication: function (q) { return q.s.length ? 'Un produit vaut 0 si l’un de ses facteurs vaut 0. Solutions : ' + q.s.join(' et ') + '.' : 'Un carré n’est jamais négatif : il n’y a pas de solution.'; },
    exemples: function (q) { const s = q.s; return !s.length ? [[{ nombre: '1', s1: '5', s2: '' }, 'nombre']] : s.length < 2 ? [] : [[{ nombre: '1', s1: s[1], s2: '' }, 'manque'], [{ nombre: '2', s1: s[0], s2: s[0] }, 'double'], [{ nombre: '2', s1: s[1], s2: '77' }, 'une_fausse'], [{ nombre: '2', s1: s[1], s2: '' }, 'incomplet']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Un produit vaut 0 si l’un de ses facteurs vaut 0. (x − 1)(x + 7) = 0 a deux solutions : 1 et −7.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
