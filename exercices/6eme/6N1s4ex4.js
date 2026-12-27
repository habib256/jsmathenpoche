/*
 * 6N1s4ex4.js — « Inégalités vraies ou fausses »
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
    id: '6N1s4ex4',
    titre: 'Inégalités vraies ou fausses',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, A = numero < 4 ? alea.entier(0, 9) : alea.entier(0, 99), x = c(), y = c(), z = c(), t = c();
      const autre = function (max) { let b; do b = alea.entier(0, max); while (b === A); return b; };
      const z1 = alea.entier(0, 9), z2 = alea.entier(0, 9);
      const d = [
        function () { return [[A, x], [autre(9), y]]; },
        function () { return [[A, x], [A, y === x ? x % 9 + 1 : y]]; },
        function () { return [[A, '0' + x], [A, x]]; },
        function () { return [[A, '' + x + y], [autre(99), '' + x + y]]; },
        function () { return [[A, '' + x + y], [A, '0' + x + y]]; },
        function () { return [[A, '' + x + y], [A, '' + x + z + t]]; },
        function () { return [[A, '' + x + y], [A, x + '0' + y]]; },
        function () { return [[A, '0' + x + y], [A, x + '0' + y]]; },
        function () { return [[A, '0' + x + y], [A, x + '0' + y]]; },
        function () { return [[A, '' + z1 + z2 + x], [A, '' + z1 + z2 + (x - 1) + '9']]; }
      ][numero - 1]();
      return { n1: d[0].join(','), n2: d[1].join(','), signe: alea.un(['<', '>']) };
    },
    vraie: function (q) { return MEP.nb(q.n1).compare(q.n2) === (q.signe === '<' ? -1 : 1); },
    verifier: function (q, reponse) { return !reponse ? 'vide' : (reponse === 'vrai') === exo.vraie(q) ? 'juste' : 'faux'; },
    solution: function (q) { return exo.vraie(q) ? 'vrai' : 'faux'; },
    explication: function (q) { return MEP.decimaux.comparer(q.n1, q.n2) + ' L’inégalité est ' + (exo.vraie(q) ? 'vraie.' : 'fausse.'); },
    consigne: function (q) {
      const h = MEP.html, t = MEP.decimaux.espacer;
      return [h('p', {}, 'Réponds par vrai ou faux.'), h('p', { 'class': 'bilan' }, t(q.n1) + ' ' + q.signe + ' ' + t(q.n2))];
    },
    saisie: { type: 'choix', choix: [['vrai', 'Vrai'], ['faux', 'Faux']] },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ol', {}, [
        'Compare d’abord les parties entières. La plus grande donne le plus grand nombre.',
        'Si elles sont égales, compare les chiffres des dixièmes, puis des centièmes, puis des millièmes…',
        'Arrête-toi au premier rang où les chiffres sont différents.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['Exemple avec ', h('strong', {}, '1\u00a0234,3'), ' et ', h('strong', {}, '1\u00a0234,28'), ' : les parties entières sont égales. 3 dixièmes, c’est plus que 2 dixièmes, donc 1\u00a0234,3 > 1\u00a0234,28.']),
        h('p', {}, 'Le nombre qui a le plus de chiffres n’est pas toujours le plus grand ! Tu peux écrire des zéros pour avoir autant de chiffres après la virgule : 1\u00a0234,30 et 1\u00a0234,28.'),
        h('p', {}, 'Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
