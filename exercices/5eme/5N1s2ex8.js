/*
 * 5N1s2ex8.js — « Les opérations prioritaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Questions 1 ; 2 et 3 ; 4 et 5 : types 1 à 4, 5 à 8, 9 à 12, avec deux, trois puis quatre opérations.
  const TYPES = {
    1: function (R) { return R(2, 10) + '+' + R(2, 10) + '×' + R(2, 10); },
    2: function (R) { const b = R(2, 17); return b + R(2, 9) + '−' + b + '+' + R(2, 10); },
    3: function (R) { return R(2, 10) + '×(' + R(2, 10) + '+' + R(2, 10) + ')'; },
    4: function (R) { const b = R(2, 9); return b * R(2, 9) + '÷' + b + '×' + R(2, 10); },
    5: function (R) { let a, b, c; do { a = R(6, 60); b = R(2, 9); c = R(2, 9); } while (a <= b * c); return a + '−' + b + '×' + c + '+' + R(2, 10); },
    6: function (R) { const b = R(2, 9), c = R(1, 9), d = R(1, 11 - c); return b * (c + d) + R(1, 21) + '−' + b + '×(' + c + '+' + d + ')'; },
    7: function (R) { const d = R(2, 7), k = R(2, 7); return R(2, 5) + '×(' + (k + R(2, 9)) + '−' + d * k + '÷' + d + ')'; },
    8: function (R) { const c = R(1, 9), e = R(2, 9); return e * R(2, 9) + '÷(' + (c + e) + '−' + c + ')×' + R(2, 9); },
    9: function (R) { const e = R(2, 7), d = R(1, 9); let b, c; do { b = R(2, 9); c = R(2, 9); } while (b * c <= d); return (b * c - d) * e + R(2, 32) + '−(' + b + '×' + c + '−' + d + ')×' + e; },
    10: function (R) { const d = R(2, 10), k = R(2, 9); return R(2, 10) + '×(' + (k + R(1, 10)) + '−' + d * k + '÷' + d + ')+' + R(1, 10); },
    11: function (R) { const e = R(1, 10), d = R(1, 10), c = d + R(1, 10), f = R(1, 10); return f * e + R(0, 19) + '−(' + (c + d + f) + '−' + c + '−' + d + ')×' + e; },
    12: function (R) { const d = R(2, 10); let c, e, b, k; do { c = R(2, 9); e = R(2, 9); k = R(2, 9); b = e * k - c * d; } while (b <= 0); return k + R(2, 32) + '−(' + b + '+' + c + '×' + d + ')÷' + e; }
  };

  const exo = {
    id: '5N1s2ex8',
    titre: 'Les opérations prioritaires',
    questions: 5,
    essais: 1,
    modules: ['demonstration', 'formules', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: { vide: 'Il faut toucher un signe opératoire !' },
    messages: { priorite: 'Faux ! Ce n’est pas l’opération prioritaire.' },
    preparer: function (alea) {
      return [alea.entier(1, 4)].concat(alea.parmi(2, [5, 6, 7, 8]), alea.parmi(2, [9, 10, 11, 12])).map(function (n, i) { return { lettre: 'ABCDE'[i], expr: TYPES[n](alea.entier) }; });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    consigne: function (q) {
      return [MEP.html('p', {}, [q.lettre + ' = ' + MEP.calculs.montrer(q.expr) + '. Touche le signe de l’opération prioritaire : le calcul se réécrit, et tu recommences jusqu’au résultat.']),
        MEP.html('p', {}, 'Après une erreur, tu peux continuer le calcul, mais la question ne rapporte plus de point.')];
    },
    // La dernière opération est la seule possible : on montre le calcul terminé.
    temps: function (q) {
      const C = MEP.calculs, l = C.lignes(q.expr);
      return MEP.tempsPriorites(q.expr).slice(0, -1).concat({
        titre: 'Fin du calcul', observer: true,
        consigne: function () { return ['Il ne reste qu’une opération. Regarde bien le calcul détaillé :', C.redaction(q.lettre, l)]; }
      });
    },
    aide: function (zone) {
      MEP.calculs.aide([
        'On effectue d’abord les calculs entre parenthèses. Dans chaque calcul, les multiplications et les divisions passent avant les additions et les soustractions.',
        'S’il ne reste que des additions et des soustractions, ou que des multiplications et des divisions, on calcule de gauche à droite.',
        ['Z', '50−(4+18÷3)×2', 'On calcule d’abord 18 ÷ 3, dans les parenthèses, puis 4 + 6, puis 10 × 2, et enfin 50 − 20.']
      ])(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
