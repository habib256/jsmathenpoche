/*
 * 5N1s2ex2.js — « L’opération prioritaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // rang : place du signe à toucher, de gauche à droite.
  const TYPES = {
    1: function (R) { const b = R(2, 10), c = R(2, 10); return [R(2, 10) + '+' + b + '×' + c, 1, 'Il faut effectuer le produit ' + b + ' × ' + c + ' en priorité.']; },
    2: function (R) { const b = R(2, 17), a = b + R(2, 9); return [a + '−' + b + '+' + R(2, 10), 0, 'Il n’y a que des additions et des soustractions : on calcule de gauche à droite, en commençant par ' + a + ' − ' + b + '.']; },
    3: function (R) { return [R(2, 10) + '×(' + R(2, 10) + '+' + R(2, 10) + ')', 1, PARENTHESES]; },
    4: function (R) { const b = R(2, 9), a = b * R(2, 9); return [a + '÷' + b + '×' + R(2, 10), 0, 'Il n’y a que des multiplications et des divisions : on calcule de gauche à droite, en commençant par ' + a + ' ÷ ' + b + '.']; },
    5: function (R) { const c = R(1, 10); return [R(2, 10) + '×(' + (c + R(2, 10)) + '−' + c + ')', 1, PARENTHESES]; },
    6: function (R) { const c = R(1, 10), b = R(2, 10); let a; do a = R(2, 10); while (a * b <= c); return [a + '×' + b + '−' + c, 0, 'Il faut commencer par calculer le produit ' + a + ' × ' + b + '.']; },
    7: function (R) { const c = R(1, 10), d = R(2, 10); return [d * R(2, 10) + '÷(' + (c + d) + '−' + c + ')', 1, PARENTHESES]; },
    8: function (R) { const c = R(1, 8), b = R(2, 10), a = (c + R(1, 8)) * b; return [a + '÷' + b + '−' + c, 0, 'Il faut commencer par calculer le quotient ' + a + ' ÷ ' + b + '.']; },
    9: function (R) { const c = R(1, 10), b = R(1, 10); return [(b + c + R(2, 10)) + '−(' + b + '+' + c + ')', 1, PARENTHESES]; },
    10: function (R) { const c = R(1, 10), b = R(2, 10); return [b * c * R(2, 10) + '÷(' + b + '×' + c + ')', 1, PARENTHESES]; }
  };
  const PARENTHESES = 'Il faut commencer par effectuer le calcul entre parenthèses.';

  const exo = {
    id: '5N1s2ex2',
    titre: 'L’opération prioritaire',
    essais: 1,
    modules: ['zones', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: { vide: 'Il faut toucher un signe opératoire !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) {
      return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).map(function (n, i) { const t = TYPES[n](alea.entier); return { lettre: 'ABCDEFGHIJ'[i], expr: t[0], rang: t[1], raison: t[2] }; });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    verifier: function (q, r) { return MEP.comparerZones(r, String(q.rang)); },
    solution: function (q) { return { zones: String(q.rang) }; },
    explication: function (q) { return [q.raison, MEP.calculs.redaction(q.lettre, MEP.calculs.lignes(q.expr))]; },
    consigne: function (q, champ) { return ['Touche le signe de l’opération prioritaire.', MEP.html('p', {}, [champ('zones')])]; },
    saisie: function (q) { return { type: 'zones:expression', avant: q.lettre + '=', texte: q.expr, toucher: 'signes', nombre: 1 }; },
    exemples: function (q) { return [[{ zones: String(1 - q.rang) }, 'faux']]; },
    aide: function (zone) {
      MEP.calculs.aide([
        'On effectue d’abord les calculs entre parenthèses.',
        ['A', '20−(3+12)', 'On commence par 3 + 12.'],
        'Sans parenthèses, les multiplications et les divisions passent avant les additions et les soustractions.',
        ['B', '30−4×7', 'On commence par 4 × 7.'],
        'S’il ne reste que des additions et des soustractions, ou que des multiplications et des divisions, on calcule de gauche à droite.',
        ['C', '31−11+12', 'On commence par 31 − 11.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
