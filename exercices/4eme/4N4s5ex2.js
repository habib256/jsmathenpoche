/*
 * 4N4s5ex2.js — « Programmes de calcul »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Écriture décimale du quotient n/d (toujours exact ici).
  const Q = function (n, d) { return MEP.quotient(n, d).decimal().texte(); };
  // Pour chaque question : programme, puis les trois expressions (la première est la bonne) et l'explication.
  const PROGRAMMES = {
    1: function (q, x) {
      return { lignes: ['Calculer le double de ce nombre ;', 'Retrancher ' + q.a + ' au résultat ;', 'Multiplier le nouveau résultat par ' + q.b + '.'],
        juste: '(2' + x + ' - ' + q.a + ') × ' + q.b, faux: ['2' + x + ' - ' + q.a + ' × ' + q.b, x + ' × ' + q.b + ' - ' + q.a + ' × 2'],
        dire: ['Le double du nombre : ', '2' + x, '. On retranche ' + q.a + ' : ', '2' + x + ' - ' + q.a, '. On multiplie tout ce résultat par ' + q.b + ' : il faut des parenthèses.'] };
    },
    2: function (q, x) {
      return { lignes: ['Calculer le double de ce nombre ;', 'Ajouter ' + q.a + ' au résultat ;', 'Multiplier le nombre de départ par le nouveau résultat.'],
        juste: x + '(2' + x + ' + ' + q.a + ')', faux: [x + ' × 2' + x + ' + ' + q.a, '2' + x + ' + ' + q.a],
        dire: ['Le double du nombre, augmenté de ' + q.a + ' : ', '2' + x + ' + ' + q.a, '. On multiplie ', x, ' par toute cette somme : il faut des parenthèses.'] };
    },
    3: function (q, x) {
      return { lignes: ['Calculer le carré de ce nombre ;', 'Ajouter au résultat le carré de la différence entre ce nombre et ' + q.a + '.'],
        juste: x + '² + (' + x + ' - ' + q.a + ')²', faux: [x + '² + ' + x + ' - ' + q.a + '²', x + '² + ' + x + '² - ' + q.a],
        dire: ['La différence entre le nombre et ' + q.a + ' : ', x + ' - ' + q.a, '. C’est toute cette différence qui est au carré : ', '(' + x + ' - ' + q.a + ')²', '.'] };
    },
    4: function (q, x) {
      return { lignes: ['Calculer le carré de ce nombre ;', 'Soustraire du résultat la différence entre ce nombre et ' + q.a + '.'],
        juste: x + '² - (' + x + ' - ' + q.a + ')', faux: [x + '² - ' + x + ' - ' + q.a, x + ' - ' + q.a + ' - ' + x + '²'],
        dire: ['Le carré du nombre : ', x + '²', '. On lui soustrait toute la différence ', x + ' - ' + q.a, ' : il faut des parenthèses.'] };
    },
    5: function (q, x) {
      const m = Q(q.a, 2), k = Q(2, q.a);
      return { lignes: ['Multiplier ce nombre par ' + q.a + ' ;', 'Ajouter ' + m + ' ;', 'Multiplier le tout par ' + k + ' ;', 'Retrancher 1.'],
        juste: k + '(' + q.a + x + ' + ' + m + ') - 1', faux: ['(' + x + ' - 1) × ' + k + ' + ' + m + ' × ' + q.a, q.a + x + ' + ' + m + ' × ' + k + ' - 1'],
        dire: ['Après les deux premières étapes : ', q.a + x + ' + ' + m, '. On multiplie le tout par ' + k + ' : il faut des parenthèses. On retranche 1 à la fin.'] };
    }
  };

  const exo = {
    id: '4N4s5ex2',
    titre: 'Programmes de calcul',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/4N4litteral'],
    tirer: function (numero, alea) {
      const a = numero === 1 ? alea.entier(2, 9) : numero === 5 ? alea.un([4, 5, 8, 10]) : alea.entier(3, 9); // question 5 : 2 ÷ a est décimal
      return { numero: numero, x: MEP.litteral.lettre(alea), a: a, b: alea.entier(3, 9), ordre: alea.melange(['juste', 'f1', 'f2']) };
    },
    programme: function (q) { return PROGRAMMES[q.numero](q, q.x); },
    remarques: { vide: 'Il faut choisir une réponse !' },
    verifier: function (q, r) { return !r ? 'vide' : r === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      const p = exo.programme(q);
      return p.dire.map(function (t, i) { return i % 2 ? MEP.litteral.E(t) : t; }).concat(' L’expression est ', MEP.litteral.E(p.juste), '.');
    },
    consigne: function (q) {
      const L = MEP.litteral, h = MEP.html;
      return [L.p(['Sélectionne l’expression qui correspond à l’application de ce programme de calcul pour un nombre ', L.E(q.x), ' quelconque :']),
        h('ol', { style: 'margin:8px 0;padding-left:30px' }, exo.programme(q).lignes.map(function (t) { return h('li', { style: 'margin:4px 0' }, t); }))];
    },
    saisie: function (q) {
      const p = exo.programme(q), t = { juste: p.juste, f1: p.faux[0], f2: p.faux[1] };
      return { type: 'choix', choix: q.ordre.map(function (n) { return [n, MEP.litteral.E(t[n])]; }) };
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On écrit l’expression étape par étape. Quand une étape porte sur tout le résultat précédent, on met ce résultat entre parenthèses.'),
        L.p(['Exemple, pour un nombre ', E('f'), ' :']),
        L.liste([['diminuer le nombre de 11 : ', E('f - 11')], ['multiplier le résultat par 12 : ', E('(f - 11) × 12'), ', ou ', E('12(f - 11)')], ['ôter 20 : ', E('12(f - 11) - 20')]]),
        L.p(['Sans les parenthèses, ', E('f - 11 × 12'), ' voudrait dire que seul 11 est multiplié par 12.']),
        L.p(['Le carré de la somme de ', E('f'), ' et de 11 s’écrit ', E('(f + 11)²'), '. La somme des carrés s’écrit ', E('f² + 11²'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
