/*
 * 5N4s2ex3.js — « Simplifier le produit entre deux lettres »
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
    id: '5N4s2ex3',
    titre: 'Simplifier le produit entre deux lettres',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_developpee: 'C’est égal, mais garde la forme de l’énoncé : supprime seulement les signes × !' },
    messages: { faux: 'Faux !', signe: 'Tu n’as pas appliqué la convention : il reste un signe × !', envers: 'Écriture incorrecte ! Il n’y a que des lettres dans l’énoncé.' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = alea.parmi(3, L.LETTRES);
      const depart = ['π×D', l[0] + '×' + l[1], l.join('×'), 'k×a+k×b', 'B×h+b×h'][numero - 1], v = depart.replace(/×/g, '');
      return {
        convention: numero < 3 ? 'On convient, dans une multiplication écrite en ligne, de ne plus noter le signe × quand il est placé entre deux lettres désignant des nombres distincts (donc entre deux lettres différentes).' : '',
        enonce: 'Donne une écriture simplifiée de cette expression :', lignes: [depart + ' = {reponse}'], champs: { reponse: { v: v } },
        lettres: [['π', 'D'], l.slice(0, 2), l, ['k', 'a', 'b'], ['B', 'b', 'h']][numero - 1], sans: ['²'],
        note: numero === 1 ? 'La lettre π désigne le nombre « pi » et la lettre D désigne un nombre quelconque.' : L.designe([[], l.slice(0, 2), l, ['k', 'a', 'b'], ['B', 'b', 'h']][numero - 1]),
        correction: [numero < 4 ? 'On n’écrit pas le signe × entre deux lettres :' : 'On n’écrit pas le signe × entre deux lettres. Le signe + reste :', '$' + depart + ' = ' + v].concat(numero === 1 ? [] : 'L’ordre des lettres dans un produit ne change pas le résultat.'), depart: depart
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) {
      const t = q.champs.reponse.v.split('+'), r = function (x) { return x.split('').reverse().join(''); };
      return [t.map(r).join('+')].concat(t.length > 1 ? [t[1] + '+' + t[0], r(t[1]) + '+' + t[0]] : []);
    },
    exemples: function (q) {
      const v = q.champs.reponse.v;
      return [[q.depart, 'signe'], [v[0], 'faux'], [v + '+', 'ecriture'], [v + '2', 'envers']].concat(v === 'ka+kb' ? [['k(a+b)', 'non_developpee'], ['kab', 'faux']] : v === 'Bh+bh' ? [['h(B+b)', 'non_developpee'], ['bh+bh', 'faux']] : []);
    },
    aide: function (zone) {
      MEP.litteral5N4.aide(zone, ['Entre deux lettres différentes, on n’écrit pas le signe ×.', ['p×g = pg', '(ou _gp_)'], ['v×t×n = vtn'], 'On garde les signes + et −.', ['u×w+3 = uw+3'], ['s×L+m×t = sL+mt']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
