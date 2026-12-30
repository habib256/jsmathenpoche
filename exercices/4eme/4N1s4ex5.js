/*
 * 4N1s4ex5.js — « Calculs et priorités (assistés) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les douze calculs d'origine : les quatre premiers sont le même (question 1), 5 à 8 (questions 2 et 3), 9 à 12 (questions 4 et 5).
  const PREMIER = function (r) { return r(2, 9) + '-' + r(2, 9) + '×(-' + r(2, 9) + ')+' + r(2, 9); };
  const CALCULS = [null, PREMIER, PREMIER, PREMIER, PREMIER,
    function (r, j) { const n = j(function () { return [r(6, 60), r(2, 9), r(2, 9)]; }, function (x) { return x[0] > x[1] * x[2]; }); return n[0] + '-' + n[1] + '×' + n[2] + '+' + r(2, 10); },
    function (r) { const b = r(2, 9), c = r(1, 9), d = r(1, 11 - c); return b * (c + d) + r(1, 21) + '-' + b + '×(' + c + '+' + d + ')'; },
    function (r) { const d = r(2, 6), k = r(2, 7); return r(2, 5) + '×(' + (k + r(1, 4)) + '-' + d * k + '÷' + d + ')'; },
    function (r) { const c = r(1, 9), k = r(2, 9); return k * r(2, 9) + '÷(' + (c + k) + '-' + c + ')×' + r(2, 9); },
    function (r, j) {
      const e = r(2, 7), d = r(1, 9), n = j(function () { return [r(2, 9), r(2, 9)]; }, function (x) { return x[0] * x[1] > d; });
      return (n[0] * n[1] - d) * e + r(2, 32) + '-(' + n[0] + '×' + n[1] + '-' + d + ')×' + e;
    },
    function (r) { const d = r(2, 6), k = r(2, 9); return r(2, 9) + '×(' + (k + r(1, 3)) + '-' + d * k + '÷' + d + ')+' + r(1, 10); },
    function (r) { const d = r(1, 10), c = d + r(1, 10); return '-' + r(20, 28) + '-(' + (c + d + r(1, 10)) + '-' + c + '-' + d + ')×(-' + r(1, 10) + ')'; },
    function (r, j) {
      const d = r(2, 10), n = j(function () { const e = r(2, 9), k = r(7, 14), c = r(2, 9); return [e, k, c, e * k - c * d]; }, function (x) { return x[3] > 0; });
      return '-' + (n[1] + r(32, 35)) + '-(' + n[3] + '+' + n[2] + '×' + d + ')÷' + n[0];
    }
  ];

  const exo = {
    id: '4N1s4ex5',
    titre: 'Calculs et priorités (assistés)',
    questions: 5,
    essais: 1,
    modules: ['demonstration', 'champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Touche le signe de l’opération prioritaire, puis écris son résultat !', incomplet: 'Il faut toucher le signe d’une opération et écrire son résultat !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { priorite: 'Non ! Ce n’est pas l’opération prioritaire.', calcul: 'C’est la bonne opération, mais son résultat est faux !' },
    preparer: function (alea) { return MEP.calculs4N1.ordre(alea); },
    tirer: function (numero, alea, partie) { const n = partie.serie[numero - 1]; return { n: n, calcul: CALCULS[n](function (a, b) { return alea.entier(a, b); }, MEP.calculs4N1.jusqua).replace(/-/g, '−') }; },
    consigne: function (q) { return [MEP.html('p', {}, 'À chaque étape, touche le signe de l’opération prioritaire, puis écris son résultat.'), MEP.html('p', { 'class': 'bilan' }, MEP.formule(q.calcul))]; },
    temps: function (q) { return MEP.tempsPriorites(q.calcul, { resultats: true, essais: 1, touches: '1234567890−'.split('') }); },
    aide: function (zone) {
      MEP.calculs4N1.reglePriorites(zone);
      zone.append(MEP.html('p', {}, 'Exemple : dans 2 − 3 × 5, on commence par 3 × 5 = 15. Il reste 2 − 15 = −13.'));
      MEP.calculs4N1.regleSomme(zone);
      MEP.calculs4N1.regleProduit(zone, true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
