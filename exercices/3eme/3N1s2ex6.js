/*
 * 3N1s2ex6.js — « Nombres premiers entre eux »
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
    id: '3N1s2ex6',
    titre: 'Nombres premiers entre eux',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    questions: 5,
    essais: 1,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut choisir une justification, écrire un nombre et choisir Vrai ou Faux !', zeros: 'Supprime les zéros inutiles !', un: 'Tu dois choisir un diviseur commun autre que 1 !' },
    messages: { faux: 'Faux !', justification: 'Faux ! Le nombre donné ne convient pas.', conclusion: 'Faux ! La justification est bonne, mais pas la conclusion.' },
    tirer: function (numero, alea) {
      const A = MEP.arithmetique3N1, premiers = alea.entier(0, 1) === 1, b = numero < 3 ? [20, 99] : [100, 499];
      let n, m, d;
      do { n = alea.entier(b[0], b[1]); m = alea.entier(b[0], b[1]); d = A.euclide(n, m).length; } while ((A.pgcd(n, m) === 1) !== premiers || A.divise(n, m) || (numero < 3 ? d !== 4 : d > 4));
      return { numero: numero, n: n, m: m };
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1;
      return [A.p('Les nombres ' + q.n + ' et ' + q.m + ' sont-ils premiers entre eux ?' + (q.numero < 3 ? ' On rappelle que deux nombres sont premiers entre eux lorsque leur PGCD est égal à 1.' : '')), A.p('Choisis une façon de justifier ta réponse :'), champ('j'),
        A.p('Nombre qui justifie ta réponse : {v}', champ), A.p('« Les nombres ' + q.n + ' et ' + q.m + ' sont premiers entre eux. » Cette phrase est :'), champ('c')];
    },
    saisie: function (q) {
      return { type: 'champs', touches: MEP.arithmetique3N1.CHIFFRES, champs: {
        j: { etiquette: 'Justification', boutons: true, choix: [['pgcd', 'Donner le PGCD de ' + q.n + ' et de ' + q.m], ['diviseur', 'Citer un diviseur commun à ' + q.n + ' et à ' + q.m + ', autre que 1']] },
        v: { max: 3, etiquette: 'Nombre qui justifie la réponse' },
        c: { etiquette: 'Conclusion', boutons: true, choix: [['V', 'Vraie'], ['F', 'Fausse']] } } };
    },
    verifier: function (q, r) {
      const g = MEP.arithmetique3N1.pgcd(q.n, q.m), v = Number(r.v);
      if (!r.j && !r.v && !r.c) return 'vide';
      if (!r.j || !r.v || !r.c) return 'incomplet';
      if (/^0\d/.test(r.v)) return 'zeros';
      if (r.j === 'diviseur' && v === 1) return 'un';
      if (r.j === 'pgcd' ? v !== g : v === 0 || q.n % v || q.m % v) return 'justification';
      return (r.c === 'V') === (g === 1) ? 'juste' : 'conclusion';
    },
    fautes: function (q, r) { const c = exo.verifier(q, r); return c === 'justification' ? ['v'] : c === 'conclusion' ? ['c'] : []; },
    solution: function (q) { const g = MEP.arithmetique3N1.pgcd(q.n, q.m); return { j: 'pgcd', v: String(g), c: g === 1 ? 'V' : 'F' }; },
    autresJustes: function (q) { return MEP.arithmetique3N1.diviseurs(MEP.arithmetique3N1.pgcd(q.n, q.m)).slice(1).map(function (d) { return { j: 'diviseur', v: String(d), c: 'F' }; }); },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      return [[a({ c: s.c === 'V' ? 'F' : 'V' }), 'conclusion'], [a({ v: '0' }), 'justification'], [a({ j: 'diviseur', v: '1' }), 'un'], [a({ j: 'diviseur', v: '0' }), 'justification'], [a({ v: '0' + s.v }), 'zeros'], [a({ j: '' }), 'incomplet']];
    },
    explication: function (q) {
      const A = MEP.arithmetique3N1, g = A.pgcd(q.n, q.m), d = A.diviseurs(g);
      return A.parEuclide(q.n, q.m).concat(A.ps(g === 1 ? [q.n + ' et ' + q.m + ' n’ont pas d’autre diviseur commun que 1 : ils sont premiers entre eux.']
        : ['Le PGCD n’est pas 1 : ' + q.n + ' et ' + q.m + ' ne sont pas premiers entre eux. On peut aussi le justifier en citant un diviseur commun : ' + d[1] + ', par exemple, divise ' + q.n + ' et ' + q.m + '.']));
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Deux nombres sont premiers entre eux lorsque leur PGCD est égal à 1, c’est-à-dire lorsque leur seul diviseur commun est 1.'),
        A.ul(['Pour montrer que deux nombres ne sont pas premiers entre eux, il suffit de citer un diviseur commun autre que 1. Exemple : 5 divise 1015 et 640, ils ne sont pas premiers entre eux.', 'Pour montrer que deux nombres sont premiers entre eux, il faut calculer leur PGCD et trouver 1.']),
        A.p('Pense aux critères de divisibilité par 2, 3, 5 et 9, puis à l’algorithme d’Euclide.'));
      A.aideEuclide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
