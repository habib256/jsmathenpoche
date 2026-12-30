/*
 * 4N5s5ex1.js — « Signe et différence »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // [début, fin, réponse] ; les six premières phrases se complètent par un signe, les quatre autres par un mot.
  const SIGNES = [
    ['a = b', 'a − b', '0', '='], ['a < b', 'a − b', '0', '<'], ['a > b', 'a − b', '0', '>'],
    ['a − b = 0', 'a', 'b', '='], ['a − b < 0', 'a', 'b', '<'], ['a − b > 0', 'a', 'b', '>']
  ];
  const MOTS = [['inférieur', 'a − b', 'negatif'], ['inférieur', 'b − a', 'positif'], ['supérieur', 'a − b', 'positif'], ['supérieur', 'b − a', 'negatif']];
  const NOMS = { positif: 'positif', negatif: 'négatif' };

  const exo = {
    id: '4N5s5ex1',
    titre: 'Signe et différence',
    essais: 1,
    modules: ['choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return { signes: alea.entier(0, 5), mots: alea.entier(0, 3) }; }, // phrase de départ de chaque partie
    tirer: function (numero, alea, partie) {
      return numero < 7 ? { genre: 'signe', n: (partie.serie.signes + numero) % 6 } : { genre: 'mot', n: (partie.serie.mots + numero) % 4 };
    },
    phrase: function (q, fin) {
      const p = (q.genre === 'signe' ? SIGNES : MOTS)[q.n];
      return q.genre === 'signe' ? 'Si $' + p[0] + '$, alors $' + p[1] + ' ' + (fin || '…') + ' ' + p[2] + '$.'
        : 'Si $a$ est ' + p[0] + ' à $b$, alors le nombre $' + p[1] + '$ est ' + (fin ? NOMS[fin] + '.' : '…');
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.genre === 'signe' ? SIGNES[q.n][3] : MOTS[q.n][2]; },
    explication: function (q) { return MEP.eq.m(exo.phrase(q, exo.solution(q))); },
    consigne: function (q) {
      const E = MEP.eq;
      return [E.para('$a$ et $b$ sont deux nombres quelconques. Complète par ' + (q.genre === 'signe' ? 'le bon symbole de comparaison :' : 'le bon mot :')), E.para(exo.phrase(q), null, q.genre === 'signe' ? 'bilan' : null)];
    },
    saisie: function (q) { return q.genre === 'signe' ? MEP.eq.signes : { type: 'choix', colonnes: 2, choix: [['positif', 'positif'], ['negatif', 'négatif']] }; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('La différence de deux nombres dit lequel est le plus grand. Prends des exemples :'), E.liste([
        '$9$ et $4$ : on enlève un nombre plus petit que $9$. $9 − 4 = 5$, et $5 > 0$.',
        '$2$ et $8$ : on enlève un nombre plus grand que $2$. $2 − 8 = −6$, et $−6 < 0$.',
        '$7$ et $7$ : la différence vaut $0$.'
      ]), E.para('Attention à l’ordre des termes : $9 − 4$ et $4 − 9$ sont opposés, ils n’ont pas le même signe.'),
      E.para('Un nombre positif est plus grand que $0$. Un nombre négatif est plus petit que $0$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
