/*
 * 3N1s1ex2.js — « Vocabulaire »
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
    id: '3N1s1ex2',
    titre: 'Vocabulaire',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 1,
    remarques: { vide: 'Il faut cocher un bouton par ligne !', incomplet: 'Il faut cocher un bouton par ligne !' },
    messages: { faux: 'Faux !' },
    // l : les cinq phrases dans l'ordre d'affichage, [rang, négative].
    tirer: function (numero, alea) {
      const b = alea.entier(2, 25), m = alea.entier(2, 12), reste = alea.entier(0, 1);
      return { a: b * m + reste, b: b, m: m, reste: reste, l: alea.melange([0, 1, 2, 3, 4]).map(function (i) { return [i, alea.entier(0, 1)]; }) };
    },
    phrase: function (q, l) {
      const a = q.a, b = q.b;
      return [[a + ' est un multiple de ' + b, a + ' a pour diviseur ' + b, a + ' est divisible par ' + b, b + ' est un diviseur de ' + a, b + ' divise ' + a],
        [a + ' n’est pas un multiple de ' + b, a + ' n’a pas pour diviseur ' + b, a + ' n’est pas divisible par ' + b, b + ' n’est pas un diviseur de ' + a, b + ' ne divise pas ' + a]][l[1]][l[0]] + '.';
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Pour chaque phrase, coche Vrai ou Faux.')].concat(q.l.map(function (l, i) {
        return MEP.html('div', { style: 'margin:8px 0' }, [MEP.html('strong', {}, exo.phrase(q, l) + ' '), champ('f' + (i + 1))]);
      }));
    },
    saisie: function (q) {
      const g = {};
      q.l.forEach(function (l, i) { g['f' + (i + 1)] = { etiquette: exo.phrase(q, l) }; });
      return { type: 'choix', choix: [['V', 'Vrai'], ['F', 'Faux']], colonnes: 2, groupes: g };
    },
    solution: function (q) { const s = {}; q.l.forEach(function (l, i) { s['f' + (i + 1)] = (q.reste === 0) === (l[1] === 0) ? 'V' : 'F'; }); return s; },
    fautes: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { return r[n] !== s[n]; }); },
    verifier: function (q, r) {
      const n = ['f1', 'f2', 'f3', 'f4', 'f5'].filter(function (x) { return r[x]; }).length;
      return n < 5 ? n ? 'incomplet' : 'vide' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    exemples: function (q) { return [[Object.assign(exo.solution(q), { f2: '' }), 'incomplet']]; },
    explication: function (q) {
      const A = MEP.arithmetique3N1;
      return [A.p(q.a + ' = ' + q.b + ' × ' + q.m + (q.reste ? ' + 1. Le reste de la division euclidienne de ' + q.a + ' par ' + q.b + ' n’est pas 0' : '. Le reste de la division euclidienne de ' + q.a + ' par ' + q.b + ' est 0') + '. Voici toutes les phrases vraies possibles :'),
        A.ul([0, 1, 2, 3, 4].map(function (i) { return exo.phrase(q, [i, q.reste]); }))];
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('30 × 11 = 330. Cette égalité se dit de plusieurs façons :'),
        A.ul(['330 est un multiple de 30 ;', '330 a pour diviseur 30 ;', '330 est divisible par 30 ;', '30 est un diviseur de 330 ;', '30 divise 330.']),
        A.p('Mais 331 = 30 × 11 + 1 : le reste de la division euclidienne de 331 par 30 n’est pas 0. Donc 331 n’est pas un multiple de 30 et 30 ne divise pas 331.'),
        A.p('Pour répondre, effectue la division euclidienne du plus grand nombre par le plus petit et regarde le reste. Lis bien chaque phrase : certaines sont négatives.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
