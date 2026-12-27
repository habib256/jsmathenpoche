/*
 * 6N1s4ex5.js — « Compléter avec le bon symbole »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);

  const SIGNES = ['<', '=', '>'];
  // Deux écritures du même nombre, avec des zéros inutiles ; a : partie entière, x et y : chiffres après la virgule.
  const EGALITES = [
    function (a, x) { return [a + ',' + x, a + ',' + x + '0']; }, // 3,5 et 3,50
    function (a, x, y) { return [a + ',' + x + y, a + ',' + x + y + '0']; }, // 3,54 et 3,540
    function (a, x) { return ['0' + a + ',' + x, a + ',' + x]; }, // 07,2 et 7,2
    function (a, x, y) { return [a + ',0' + x, a + ',0' + x + (y > 4 ? '00' : '0')]; } // 3,05 et 3,0500
  ];

  const exo = {
    id: '6N1s4ex5',
    titre: 'Compléter avec le bon symbole',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    // « = » est la bonne réponse à deux questions sur dix, à des rangs tirés au sort, avec deux sortes d'égalités différentes.
    preparer: function (alea) {
      const rangs = alea.parmi(2, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), sortes = [alea.un([0, 1, 3]), 2], s = {};
      rangs.forEach(function (r, i) { s[r] = sortes[i]; });
      return s;
    },
    tirer: function (numero, alea, partie) {
      const sorte = partie.serie[numero];
      if (sorte !== undefined) {
        const e = alea.melange(EGALITES[sorte](alea.entier(1, sorte === 2 ? 9 : 99), alea.entier(1, 9), alea.entier(1, 9)));
        return { n1: e[0], n2: e[1], zeros: sorte === 2 ? 'debut' : 'fin' };
      }
      let q;
      do q = exo.inegalite(numero, alea); while (MEP.nb(q.n1).egale(q.n2));
      return q;
    },
    inegalite: function (numero, alea) {
      const c = function () { return alea.entier(1, 9); }, x = c(), y = c(), z = c();
      const A = alea.entier(0, [9, 9, 9, 99, 99, 99, 9, 99, 99, 999][numero - 1]);
      const autre = function (max) { let b; do b = alea.entier(0, max); while (b === A); return b; };
      const d = [
        function () { return [[A, x], [autre(9), y]]; },
        function () { return [[A, '0' + x], [A, y]]; },
        function () { return [[A, '0' + x + y], [A, x]]; },
        function () { return [[A, '' + x + y], [alea.entier(0, 99), '' + x + y]]; },
        function () { return [[A, '0' + x + MEP.decimaux.tirer('z', alea)], [A, '0' + x + z]]; },
        function () { return [[A, '0' + x], [A, x]]; },
        function () { return [[A, x + '0' + y], [A, x]]; },
        function () { return [[A, '0' + x], [A, '00' + x]]; },
        function () { return [[A, '00' + x + y], [A, '0' + x]]; },
        function () { return [[A, '0' + x + alea.entier(0, 4)], [A, x]]; }
      ][numero - 1](), ordre = alea.melange(d);
      return { n1: ordre[0].join(','), n2: ordre[1].join(',') };
    },
    signe: function (q) { return SIGNES[MEP.nb(q.n1).compare(q.n2) + 1]; },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === exo.signe(q) ? 'juste' : 'faux'; },
    solution: function (q) { return exo.signe(q); },
    explication: function (q) {
      if (!q.zeros) return MEP.decimaux.comparer(q.n1, q.n2);
      const egaux = MEP.decimaux.espacer(q.n1) + BLANC + '=' + BLANC + MEP.decimaux.espacer(q.n2);
      return 'Les deux nombres sont égaux : ' + egaux + '. Les zéros écrits ' + (q.zeros === 'debut' ? 'tout à gauche de la partie entière' : 'tout à droite de la partie décimale') + ' sont inutiles : on peut les ajouter ou les enlever sans changer le nombre.';
    },
    consigne: function (q) {
      const h = MEP.html, t = MEP.decimaux.espacer;
      return [h('p', {}, 'Choisis le symbole qui remplace les pointillés.'), h('p', { 'class': 'bilan' }, t(q.n1) + ' … ' + t(q.n2))];
    },
    saisie: { type: 'choix', colonnes: 3, choix: SIGNES.map(function (s) { return [s, s]; }) },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ol', {}, [
        'Compare d’abord les parties entières. La plus grande donne le plus grand nombre.',
        'Si elles sont égales, compare les chiffres des dixièmes, puis des centièmes, puis des millièmes…',
        'Arrête-toi au premier rang où les chiffres sont différents.'
      ].map(function (t) { return h('li', {}, t); })), h('p', {}, ['Exemple avec ', h('strong', {}, '1\u00a0234,3'), ' et ', h('strong', {}, '1\u00a0234,28'), ' : les parties entières sont égales. 3 dixièmes, c’est plus que 2 dixièmes, donc 1\u00a0234,3 > 1\u00a0234,28.']),
        h('p', {}, 'Le nombre qui a le plus de chiffres n’est pas toujours le plus grand ! Tu peux écrire des zéros pour avoir autant de chiffres après la virgule : 1\u00a0234,30 et 1\u00a0234,28.'),
        h('p', {}, 'Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ». Le signe = se lit « est égal à » : 3,5' + BLANC + '=' + BLANC + '3,50, car le zéro à la fin est inutile.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
