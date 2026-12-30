/*
 * 4N5s5ex7.js — « Ordre (application, bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Ce que l'on fait à a et à b : {n} est remplacé par a, puis par b ; X est un nombre négatif à la question 5.
  const CAS = ['{n} − π', '{n} cos Y°', '{n}π', '{n} − cos Y°', '{n}X'];

  const exo = {
    id: '4N5s5ex7',
    titre: 'Ordre (application, bis)',
    questions: 5,
    essais: 1,
    modules: ['choix', 'exercices/communs/4N5ecriture'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const d = numero === 1 || numero === 4 ? 1 : 2, n = function () { return alea.entier(d, d + 9) * alea.signe(); }, q = { genre: numero, a: n() };
      do q.b = n(); while (q.b === q.a);
      if (numero === 2 || numero === 4) q.angle = alea.entier(1, 89);
      q.x = MEP.eq.lettre(alea);
      return q;
    },
    membre: function (q, n) { return CAS[q.genre - 1].replace('{n}', MEP.eq.s(n)).replace('Y', q.angle).replace('X', q.x); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return (q.a < q.b) === (q.genre !== 5) ? '<' : '>'; },
    explication: function (q) {
      const E = MEP.eq, raison = ['On soustrait le même nombre $π$ : l’ordre ne change pas.', 'On multiplie par $cos ' + q.angle + '°$, qui est positif : l’ordre ne change pas.', 'On multiplie par $π$, qui est positif : l’ordre ne change pas.',
        'On soustrait le même nombre $cos ' + q.angle + '°$ : l’ordre ne change pas.', 'On multiplie par $' + q.x + '$, qui est négatif : l’ordre est inversé.'][q.genre - 1];
      return E.blocs(['$' + E.s(q.a) + (q.a < q.b ? ' < ' : ' > ') + E.s(q.b) + '$. ' + raison, 'Donc $' + exo.membre(q, q.a) + ' ' + exo.solution(q) + ' ' + exo.membre(q, q.b) + '$.']);
    },
    consigne: function (q) {
      const E = MEP.eq;
      return [E.para('Complète par le bon symbole de comparaison, sans calculatrice.'), E.para((q.genre === 5 ? 'Si $' + q.x + ' < 0$, alors ' : '') + '$' + exo.membre(q, q.a) + ' … ' + exo.membre(q, q.b) + '$', null, 'bilan')];
    },
    saisie: function () { return MEP.eq.signes; },
    aide: function (zone) {
      const E = MEP.eq;
      zone.append(E.para('Compare d’abord les deux nombres de départ. Puis cherche l’opération faite sur les deux.'), E.liste([
        'Ajouter ou soustraire un même nombre ne change pas l’ordre.',
        'Multiplier par un même nombre strictement positif ne change pas l’ordre.',
        'Multiplier par un même nombre strictement négatif inverse l’ordre.'
      ]), E.para('Exemple : $−12 < 20$ et $π > 0$, donc $−12π < 20π$.'),
      E.para('Le cosinus d’un angle aigu est un nombre compris entre $0$ et $1$. Et $π$ vaut environ $3,14$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
