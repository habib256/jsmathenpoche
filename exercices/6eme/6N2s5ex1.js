/*
 * 6N2s5ex1.js — « Vrai ou faux ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const PHRASES = [
  function (n, d) { return n + ' est divisible par ' + d + '.'; },
  function (n, d) { return d + ' est un diviseur de ' + n + '.'; },
  function (n, d) { return n + ' est un multiple de ' + d + '.'; },
  function (n, d) { return d + ' divise ' + n + '.'; },
  function (n, d) { return n + ' est dans la table de ' + d + '.'; },
  function (n, d) { return 'Le reste de la division de ' + n + ' par ' + d + ' est 0.'; },
  function (n, d) { return n + ' n’est pas divisible par ' + d + '.'; },
  function (n, d) { return d + ' n’est pas un diviseur de ' + n + '.'; },
  function (n, d) { return n + ' n’est pas un multiple de ' + d + '.'; },
  function (n, d) { return n + ' n’est pas dans la table de ' + d + '.'; },
  function (n, d) { return d + ' ne divise pas ' + n + '.'; }
  ];

  const exo = {
    id: '6N2s5ex1',
    titre: 'Vrai ou faux ?',
    essais: 1,
    modules: ['choix'],
    preparer: function (alea) {
      const debut = alea.melange([0, 1, 2, 3, 4, 5]), sept = debut[alea.entier(0, 4)];
      return debut.concat(sept, alea.un(debut.filter(function (n) { return n !== sept; })), alea.parmi(2, [6, 7, 8, 9, 10]));
    },
    // n et d : les deux nombres de la phrase. Une fois sur six, ils sont échangés ; cinq fois sur quatorze, il y a un reste.
    tirer: function (numero, alea, partie) {
      const d = numero >= 6 && numero <= 8 ? alea.un([2, 3, 5, 9, 10]) : alea.entier(2, numero === 1 ? 5 : 10);
      const facteur = numero === 1 ? alea.entier(3, 10) : alea.entier(2, { 6: 30, 7: 50, 8: 99 }[numero] || 10);
      const n = d * facteur + (alea.entier(1, 14) <= 5 ? alea.entier(1, d - 1) : 0), echange = alea.entier(1, 6) === 1;
      return { phrase: partie.serie[numero - 1], n: echange ? d : n, d: echange ? n : d };
    },
    remarques: { vide: 'Il faut choisir une réponse !' },
    // Les phrases de rang 6 à 10 sont négatives.
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return (q.n % q.d === 0) === (q.phrase < 6) ? 'V' : 'F'; },
    explication: function (q) {
      const r = q.n % q.d, quotient = (q.n - r) / q.d;
      return 'On divise ' + q.n + ' par ' + q.d + ' : ' + q.n + ' = ' + q.d + ' × ' + quotient + ' + ' + r + '. Le reste ' + (r ? 'n’est pas 0' : 'est 0') + ', donc ' + q.n +
        (r ? ' n’est pas divisible par ' : ' est divisible par ') + q.d + '. La phrase est ' + (exo.solution(q) === 'V' ? 'vraie.' : 'fausse.');
    },
    consigne: function (q) { return [MEP.html('p', {}, 'Réponds par Vrai ou Faux.'), MEP.html('p', {}, MEP.html('strong', {}, PHRASES[q.phrase](q.n, q.d)))]; },
    saisie: { type: 'choix', choix: [['V', 'Vrai'], ['F', 'Faux']], colonnes: 2 },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Un nombre est divisible par un autre quand le reste de la division est 0.'),
        h('p', {}, 'Exemple : 208 = 13 × 16 + 0. Le reste est 0. On peut dire :'),
        h('ul', {}, ['208 est divisible par 13 ;', '208 est un multiple de 13 ;', '208 est dans la table de 13 (la table continue après 13 × 10) ;', '13 est un diviseur de 208 ;', '13 divise 208.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Attention à l’ordre des deux nombres : 13 n’est pas divisible par 208.'),
        h('p', {}, 'Contre-exemple : 210 = 13 × 16 + 2. Le reste n’est pas 0 : 210 n’est pas divisible par 13.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
