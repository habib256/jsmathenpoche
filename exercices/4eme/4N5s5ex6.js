/*
 * 4N5s5ex6.js — « Ordre (application) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // c : ce qui multiplie ou s'ajoute ; s : signe de l'énoncé. Questions 8 et 9 : l'énoncé porte sur −x.
  const CAS = [['−', '<'], ['+', '<'], ['−', '>'], ['+', '>'], ['×', '<'], ['×', '>'], ['×−', '>'], ['opp', '>'], ['opp×', '<'], ['×−', '<']];
  const exo = {
    id: '4N5s5ex6',
    titre: 'Ordre (application)',
    essais: 1,
    modules: ['expressions', 'formules', 'nombres', 'exercices/communs/4N5inegalites'],
    remarques: { vide: 'Il faut compléter la zone de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : écris un seul nombre d’un côté !', imprecise: 'C’est correct, mais ce n’est pas assez précis !' },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens de l’inégalité !', equivalente: 'Faux ! Ce n’est pas l’expression demandée !' },
    tirer: function (numero, alea) {
      const I = MEP.ineg, cas = CAS[numero - 1], x = I.lettre(alea), a = alea.entier(0, 9) * alea.signe() + 0, b = alea.entier(2, 11), s = cas[1], t = s === '<' ? '>' : '<', o = cas[0];
      const e = o === '−' ? x + '−' + b : o === '+' ? x + '+' + b : o === '×' || o === 'opp×' ? b + x : o === '×−' ? '−' + b + x : x;
      const v = o === '−' ? a - b : o === '+' ? a + b : o === '×' ? a * b : o === 'opp' ? -a : -a * b, inverse = o.length > 1;
      return { op: o, x: x, a: a, b: b, donnee: (o.indexOf('opp') ? '' : '−') + x + s + I.n(a), lettres: [x], l: [{ genre: 'entiere', e: e, but: e + (inverse ? t : s) + I.n(v + 0) }] };
    },
    verifier: function (q, r) { return MEP.ineg.verifier(q, { r0: r }); },
    solution: function (q) { return q.l[0].but; },
    explication: function (q) {
      const I = MEP.ineg, n = I.n(q.a), s = q.donnee.match(/[<>]/)[0], t = s === '<' ? '>' : '<', but = 'c’est-à-dire $' + q.l[0].but + '$.', si = 'Si $' + q.donnee + '$, alors ';
      const fois = function (k, g) { return si + '$' + k + '×' + g + t + k + '×' + I.p(q.a) + '$,'; };
      if (q.op === '−' || q.op === '+') return I.blocs([si + '$' + q.x + q.op + q.b + s + n + q.op + q.b + '$ : on ' + (q.op === '+' ? 'ajoute' : 'soustrait') + ' le même nombre, l’ordre ne change pas.', 'Donc $' + q.l[0].but + '$.']);
      if (q.op === '×') return I.blocs([si + '$' + q.b + q.x + s + q.b + '×' + I.p(q.a) + '$ : on multiplie par un nombre positif, l’ordre ne change pas.', 'Donc $' + q.l[0].but + '$.']);
      return I.blocs([q.op === '×−' ? fois('−' + q.b, q.x) : fois(q.op === 'opp' ? '(−1)' : '(−' + q.b + ')', '(−' + q.x + ')'), but, 'On a multiplié par un nombre négatif : l’ordre est inversé.']);
    },
    consigne: function (q, champ) {
      const I = MEP.ineg;
      return [I.para('$' + q.x + '$ est un nombre quelconque. Complète la zone de saisie en utilisant une comparaison.'), I.para('Si $' + q.donnee + '$, que peut-on dire de $' + q.l[0].e + '$ ? {reponse}', champ)];
    },
    saisie: { type: 'expressions', lettres: function (q) { return q.lettres; }, avec: ['<', '>'], sans: ['×', '(', ')', '²'], max: 9 },
    exemples: function (q) {
      const but = q.l[0].but, m = but.split(/[<>]/), petit = /</.test(but), l = MEP.ineg.exemples(q).map(function (c) { return [c[0].r0, c[1]]; });
      return l.concat([[m[0] + (petit ? '<999' : '>−999'), 'imprecise'], [m[0] + (petit ? '<−999' : '>999'), 'faux']]).concat(q.op.length === 1 && q.op !== '×' ? [[q.donnee, 'equivalente']] : []);
    },
    autresJustes: function (q) { return [MEP.ineg.retournee(q.l[0].but)]; },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.liste(['Ajouter ou soustraire un même nombre aux deux membres ne change pas l’ordre.', 'Multiplier les deux membres par un même nombre positif ne change pas l’ordre.', 'Multiplier les deux membres par un même nombre négatif inverse l’ordre.']),
        I.para('Exemples : si $t<20$, alors $t+13<33$ et $15t<300$, mais $−15t>−300$.'), I.para('Si $−t>20$, on multiplie par $−1$ : $t<−20$.'), I.para('Écris l’expression demandée, le signe < ou >, puis le nombre calculé.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
