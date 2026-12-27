/*
 * 6N2s3ex4.js — « Opérations à trous (de tête) »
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
    id: '6N2s3ex4',
    titre: 'Opérations à trous (de tête)',
    essais: 2,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    // Premiers nombres des dix questions, tous différents.
    preparer: function (alea) { return alea.parmi(10, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]); },
    // L'opération suit le numéro : +, −, ×, +, −, ×…
    tirer: function (numero, alea, partie) {
      const a = partie.serie[numero - 1], b = alea.entier(2, 20), op = ['×', '+', '−'][numero % 3], place = numero % 2;
      let n;
      if (op === '−') return { op: op, nombres: [a + b, b], place: place };
      if (numero === 3) return { op: op, nombres: [alea.entier(4, 11), alea.entier(4, 10)], place: place };
      if (numero < 6) return { op: op, nombres: [a, b], place: place };
      if (op === '+') return { op: op, nombres: [a, b, alea.entier(2, 10)], place: alea.entier(0, 2) };
      do n = [alea.entier(2, 9), alea.entier(2, 10), alea.entier(2, 9)];
      while (exo.calculer(op, n) >= 100 && exo.calculer(op, n) % 10 !== 0);
      return { op: op, nombres: n, place: alea.entier(0, 2) };
    },
    calculer: function (op, l) { return l.reduce(function (x, y) { return op === '+' ? x + y : op === '−' ? x - y : x * y; }); },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, q.nombres[q.place]); },
    solution: function (q) { return String(q.nombres[q.place]); },
    explication: function (q) {
      const r = exo.calculer(q.op, q.nombres), x = q.nombres[q.place], autres = q.nombres.filter(function (n, i) { return i !== q.place; });
      if (q.op === '−') return q.place ? q.nombres[0] + ' − ' + r + ' = ' + x + '.' : r + ' + ' + q.nombres[1] + ' = ' + x + '.';
      const connu = exo.calculer(q.op, autres);
      return (autres.length > 1 ? autres.join(' ' + q.op + ' ') + ' = ' + connu + ', puis ' : '') + r + (q.op === '+' ? ' − ' : ' ÷ ') + connu + ' = ' + x + '.';
    },
    consigne: function (q, champ) { return MEP.calcul.trous('Calcule le nombre manquant dans l’opération.', q.nombres, q.place, q.op, exo.calculer(q.op, q.nombres), champ); },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return MEP.calcul.exemples(q.nombres[q.place]); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Regarde le signe et la place du nombre manquant, puis choisis la bonne opération.'),
        h('ul', {}, ['64 + ? = 71 : on soustrait. 71 − 64 = 7.', '? − 42 = 35 : on additionne. 35 + 42 = 77.', '65 − ? = 25 : on soustrait. 65 − 25 = 40.',
          '12 × ? = 84 : on divise. 84 ÷ 12 = 7.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Avec trois nombres, regroupe d’abord ceux que tu connais : 31 + ? + 7 = 56 devient 38 + ? = 56.'),
        h('p', {}, 'Si tu hésites, refais les trois exercices précédents.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
