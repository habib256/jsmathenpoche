/*
 * 4N5s5ex4.js — « Ordre et opérations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // [début (s : le signe de l'énoncé), condition sur c, membre de gauche, membre de droite, l'ordre est inversé]
  const PHRASES = [
    ['a s b', '', 'a + c', 'b + c'], ['a s b', '', 'a − c', 'b − c'],
    ['a s b', '>', 'a × c', 'b × c'], ['a s b', '>', 'a ÷ c', 'b ÷ c'], ['a s b', '<', 'a × c', 'b × c', true], ['a s b', '<', 'a ÷ c', 'b ÷ c', true],
    ['a + c s b + c', '', 'a', 'b'], ['a − c s b − c', '', 'a', 'b'],
    ['a × c s b × c', '>', 'a', 'b'], ['a × c s b × c', '<', 'a', 'b', true], ['a ÷ c s b ÷ c', '<', 'a', 'b', true], ['a ÷ c s b ÷ c', '>', 'a', 'b']
  ];

  const exo = {
    id: '4N5s5ex4',
    titre: 'Ordre et opérations',
    essais: 1,
    modules: ['choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return alea.entier(0, 11); }, // les phrases se suivent à partir d'un rang au hasard
    tirer: function (numero, alea, partie) { return { n: (partie.serie + numero) % 12, signe: alea.un(['<', '>']) }; },
    phrase: function (q, fin) {
      const p = PHRASES[q.n];
      return 'Si $' + p[0].replace('s', q.signe) + '$' + (p[1] ? ' et $c ' + p[1] + ' 0$' : '') + ', alors $' + p[2] + ' ' + (fin || '…') + ' ' + p[3] + '$.';
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return PHRASES[q.n][4] ? MEP.eq.symetrique(q.signe) : q.signe; },
    explication: function (q) {
      const c = PHRASES[q.n][1];
      return MEP.eq.blocs([exo.phrase(q, exo.solution(q)), !c ? 'Ajouter ou soustraire un même nombre ne change pas l’ordre.'
        : c === '>' ? '$c$ est strictement positif : l’ordre ne change pas.' : '$c$ est strictement négatif : l’ordre est inversé.']);
    },
    consigne: function (q) {
      const E = MEP.eq;
      return [E.para('$a$, $b$ et $c$ sont trois nombres' + (/÷/.test(PHRASES[q.n].join()) ? ', avec $c$ différent de $0$' : ' quelconques') + '. Complète par le bon symbole de comparaison :'), E.para(exo.phrase(q), null, 'bilan')];
    },
    saisie: function () { return MEP.eq.signes; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Essaie avec des nombres. On part de $2 < 5$.'), E.liste([
        'On ajoute $10$ : $12$ et $15$. On soustrait $10$ : $−8$ et $−5$. Compare à chaque fois.',
        'On multiplie par $3$, un nombre positif : $6$ et $15$. Compare.',
        'On multiplie par $−3$, un nombre négatif : $−6$ et $−15$. Compare : attention, $−15$ est plus loin de zéro que $−6$, du côté négatif.'
      ]), E.para('Diviser par un nombre, c’est multiplier par son inverse, qui a le même signe.'),
      E.para('Demande-toi d’abord : quelle opération passe de la première inégalité à la seconde ? Avec un nombre de quel signe ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
