/*
 * 4N1s4ex4.js — « Les opérations prioritaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les douze calculs d'origine : 1 à 4 (question 1), 5 à 8 (questions 2 et 3), 9 à 12 (questions 4 et 5). r(a, b) : entier au hasard ; j : tire jusqu'à ce que la condition soit vraie.
  const CALCULS = [null,
    function (r) { return '-' + r(2, 10) + '+(-' + r(2, 10) + ')×' + r(2, 10); },
    function (r) { const b = r(2, 17); return b + r(2, 9) + '-' + b + '+' + r(2, 10); },
    function (r) { return r(2, 10) + '×(-' + r(2, 10) + '-' + r(2, 10) + ')'; },
    function (r) { const b = r(2, 9); return '-' + b * r(2, 9) + '÷' + b + '×(-' + r(2, 10) + ')'; },
    function (r, j) { const n = j(function () { return [r(6, 60), r(2, 9), r(2, 9)]; }, function (x) { return x[0] > x[1] * x[2]; }); return n[0] + '-(-' + n[1] + ')×(-' + n[2] + ')+' + r(2, 10); },
    function (r, j) { const b = r(2, 9), n = j(function () { return [r(1, 4), r(4, 14)]; }, function (x) { return x[0] !== x[1]; }); return b * (n[0] + n[1]) + r(1, 21) + '-' + b + '×(' + n[0] + '-' + n[1] + ')'; },
    function (r) { const d = r(2, 7), k = r(2, 7); return '-' + r(2, 5) + '×(' + (k + r(2, 9)) + '+' + d * k + '÷(-' + d + '))'; },
    function (r) { const c = r(1, 9), k = r(2, 9); return k * r(2, 9) + '÷(' + (c + k) + '-' + c + ')×(-' + r(2, 9) + ')'; },
    function (r, j) {
      const e = r(2, 7), d = r(1, 9), n = j(function () { return [r(2, 9), r(2, 9)]; }, function (x) { return x[0] * x[1] > d; });
      return (n[0] * n[1] - d) * e + r(2, 32) + '-(-' + n[0] + '×(-' + n[1] + ')-' + d + ')×(-' + e + ')';
    },
    function (r) { const d = r(2, 10), k = r(2, 9); return '-' + r(2, 10) + '×(' + (k + r(1, 10)) + '+' + d * k + '÷(-' + d + '))+' + r(1, 10); },
    function (r) { const e = r(1, 10), d = r(1, 10), c = d + r(1, 10), k = r(1, 10); return k * e + r(0, 19) + '+(' + (c + d + k) + '-' + c + '-' + d + ')×(-' + e + ')'; },
    function (r, j) {
      const d = r(2, 10), n = j(function () { const e = r(2, 9), k = r(2, 9), c = r(2, 9); return [e, k, c, e * k - c * d]; }, function (x) { return x[3] > 0; });
      return n[1] + r(2, 32) + '+(' + n[3] + '-' + n[2] + '×(-' + d + '))÷(-' + n[0] + ')';
    }
  ];

  const exo = {
    id: '4N1s4ex4',
    titre: 'Les opérations prioritaires',
    questions: 5,
    essais: 1,
    modules: ['demonstration', 'champs', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s4calculs'],
    remarques: { vide: 'Touche un signe opératoire !', incomplet: 'Le calcul n’est pas terminé : continue !' },
    messages: { faux: function (q, r) { return 'Non ! À la ligne ' + (MEP.verifierPriorites(r, q.calcul).etape + 1) + ', ce n’est pas l’opération prioritaire !'; } },
    preparer: function (alea) { return MEP.calculs4N1.ordre(alea); },
    tirer: function (numero, alea, partie) { const n = partie.serie[numero - 1]; return { n: n, calcul: CALCULS[n](function (a, b) { return alea.entier(a, b); }, MEP.calculs4N1.jusqua).replace(/\(-/g, '(−').replace(/-/g, '−') }; },
    verifier: function (q, r) { return MEP.verifierPriorites(r, q.calcul).code; },
    fautes: function (q, r) { return MEP.verifierPriorites(r, q.calcul).fautes; },
    solution: function (q) { return { ordre: MEP.priorites(q.calcul).ordre }; },
    explication: function (q) {
      const p = MEP.priorites(q.calcul), s = p.suivre(p.ordre);
      return ['D’abord les parenthèses, puis les multiplications et les divisions, enfin les additions et les soustractions.', MEP.html('ol', {}, s.calculs.map(function (c) { return MEP.html('li', {}, MEP.formule(c.texte + ' = ' + c.resultat)); }))];
    },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Touche le signe de l’opération prioritaire, puis recommence à chaque ligne jusqu’au résultat.'), champ('ordre')]; },
    saisie: function (q) { return { type: 'demonstration:priorites', nom: 'ordre', calcul: q.calcul }; },
    exemples: function (q) { return [[{ ordre: MEP.priorites(q.calcul).ordre.split(' ')[0] }, 'incomplet']]; },
    aide: function (zone) {
      MEP.calculs4N1.reglePriorites(zone);
      zone.append(MEP.html('p', {}, 'Exemple : dans 20 − 3 × (1 − 6), on commence par 1 − 6, puis la multiplication, puis la dernière opération.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
