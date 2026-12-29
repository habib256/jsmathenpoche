/*
 * 5N4s5ex5.js — « Réductions complexes »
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
    id: '5N4s5ex5',
    titre: 'Réductions complexes',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', signes: 'Il y a deux signes à la suite !', parenthese: 'Il manque une parenthèse !' },
    messages: { faux: 'Faux !', non_reduite: 'Tu peux encore réduire !', lettres: 'Une lettre ne figure pas dans l’expression de départ !' },
    tirer: function (numero, alea) {
      const l = alea.parmi(2, ['a', 'b', 'c', 'x', 'y', 'z']), n = function () { return alea.entier(2, 10); }, moins = numero === 3 || numero === 4 || numero === 7 || numero === 8;
      let a = n(), b = n();
      while (moins && Math.abs(a - b) < 2) { a = n(); b = n(); }
      return numero < 5 ? { l: l, a: a, b: b, moins: moins, genre: 'ab' } : numero < 9 ? { l: [l[0]], a: a, b: b, moins: moins, genre: 'carre' } : { l: [l[0]], a: a, b: b, c: n(), d: n(), genre: 'deux' };
    },
    // Les deux termes : 3ab et 5ba, ou 3a² et 5a²
    termes: function (q) { return q.genre === 'ab' ? [q.l[0] + q.l[1], q.l[1] + q.l[0]] : [q.l[0] + '²', q.l[0] + '²']; },
    depart: function (q) {
      const t = exo.termes(q), x = q.l[0];
      return q.genre === 'deux' ? q.a + t[0] + '+' + q.c + x + '+' + q.d + x + '+' + q.b + t[1] : q.a + t[0] + (q.moins ? '−' : '+') + q.b + t[1];
    },
    verifier: function (q, r) { return MEP.comparerExpressions(r, exo.depart(q), { forme: 'reduite', lettres: q.l }).code; },
    solution: function (q) {
      const s = q.moins ? q.a - q.b : q.a + q.b, t = (s < 0 ? '−' : '') + Math.abs(s) + exo.termes(q)[0];
      return q.genre === 'deux' ? t + '+' + (q.c + q.d) + q.l[0] : t;
    },
    explication: function (q) {
      const f = MEP.formule, t = exo.termes(q), x = q.l[0];
      if (q.genre === 'deux') return ['On regroupe les termes en ', f(t[0]), ' et les termes en ', f(x), ' : ', f('(' + q.a + '+' + q.b + ')' + t[0] + '+(' + q.c + '+' + q.d + ')' + x + ' = ' + exo.solution(q)), '. On ne peut pas réduire davantage.'];
      return (q.genre === 'ab' ? [f(t[1] + ' = ' + t[0]), ', donc '] : []).concat(f(exo.depart(q) + ' = (' + q.a + (q.moins ? '−' : '+') + q.b + ')' + t[0] + ' = ' + exo.solution(q)), '.');
    },
    exemples: function (q) {
      const s = exo.solution(q), l = [[exo.depart(q), 'non_reduite'], [q.a + q.b + 1 + exo.termes(q)[0], 'faux'], ['3+', 'ecriture'], ['3+−2', 'signes'], ['3(2', 'parenthese']];
      return q.genre === 'deux' ? l.concat([[String(q.a + q.b + q.c + q.d) + q.l[0] + '²', 'faux'], [s.replace('²', ''), 'faux']]) : l.concat([['2' + ['a', 'b', 'c', 'x', 'y', 'z'].filter(function (c) { return q.l.indexOf(c) < 0; })[0], 'lettres']]);
    },
    autresJustes: function (q) {
      return q.genre === 'deux' ? [(q.c + q.d) + q.l[0] + '+' + (q.a + q.b) + exo.termes(q)[1]] : q.genre === 'ab' ? [exo.solution(q).replace(exo.termes(q)[0], exo.termes(q)[1])] : [];
    },
    consigne: function (q, champ) {
      const h = MEP.html, f = MEP.formule;
      return [h('p', {}, 'Réduis cette écriture le plus possible :'), h('p', {}, [f(exo.depart(q)), ' = ', champ('reponse')]),
        h('p', {}, q.l.length > 1 ? ['Les lettres ', f(q.l[0]), ' et ', f(q.l[1]), ' désignent des nombres quelconques.'] : ['La lettre ', f(q.l[0]), ' désigne un nombre quelconque.'])];
    },
    saisie: { type: 'expressions', lettres: function (q) { return q.l; }, max: 14 },
    aide: function (zone) {
      const f = MEP.formule, p = function (c) { return MEP.html('p', {}, c); };
      zone.append(p('On peut réduire une somme ou une différence de termes qui ont la même partie avec des lettres.'),
        p(['L’ordre des facteurs ne compte pas : ', f('mn = m×n = n×m = nm'), '.']), p(f('8mn−5nm = (8−5)mn = 3mn')),
        p([f('nm'), ' tout seul veut dire ', f('1nm'), ' : ', f('15mn−9nm+nm = (15−9+1)mn = 7mn'), '.']), p(f('5g²−2g² = (5−2)g² = 3g²')),
        p(['Les termes en ', f('g²'), ' et les termes en ', f('g'), ' ne se réduisent pas ensemble : ', f('9g²+g−3g²+7g = 6g²+8g'), '. On s’arrête là.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
