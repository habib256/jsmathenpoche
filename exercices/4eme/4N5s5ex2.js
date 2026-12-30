/*
 * 4N5s5ex2.js — « Signe (application) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Questions 1 et 2 : signe d'une différence avec π ; 3 : quotient et racine carrée ; 4 : x + a > 0 ; 5 : x − y = a.
  const exo = {
    id: '4N5s5ex2',
    titre: 'Signe (application)',
    questions: 5,
    essais: 1,
    modules: ['choix', 'formules', 'nombres', 'exercices/communs/4N5inegalites'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const q = { genre: numero };
      if (numero === 3) { // a/b dépasse √x de moins d'un dixième
        do { q.a = alea.entier(2, 101); q.b = alea.entier(2, 101); q.x = alea.entier(2, 11); }
        while (q.x === 4 || q.x === 9 || q.a * q.a <= q.x * q.b * q.b || 10 * q.a > q.b && (10 * q.a - q.b) * (10 * q.a - q.b) >= 100 * q.x * q.b * q.b);
        let u = q.a, v = q.b;
        while (v) { const t = u % v; u = v; v = t; }
        q.a /= u; q.b /= u;
      }
      if (numero > 3) {
        q.u = MEP.ineg.lettre(alea);
        q.a = alea.entier(2, 11) * alea.signe();
        q.v = alea.un('abcxyz'.split('').filter(function (l) { return l !== q.u && (l < 'd') === (q.u < 'd'); }));
      }
      return q;
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.genre === 1 ? 'positif' : q.genre === 2 ? 'négatif' : q.genre === 3 || q.genre === 5 && q.a > 0 ? '>' : '<'; },
    explication: function (q) {
      const I = MEP.ineg, f = q.a + '/' + q.b, d = q.u + '−' + q.v, s = q.a > 0 ? '>' : '<';
      return I.blocs(q.genre === 1 ? ['$π>3$, donc $π−3>0$.', 'Ainsi $π−3$ est positif.'] : q.genre === 2 ? ['$π>3,14$, donc $3,14−π<0$.', 'Ainsi $3,14−π$ est négatif.']
        : q.genre === 3 ? ['$' + f + '−√' + q.x + '>0$, donc $' + f + '>√' + q.x + '$.']
        : q.genre === 4 ? ['Si $' + q.u + I.op(q.a) + '>0$, alors $' + I.n(-q.a) + '<' + q.u + '$.']
        : ['Si $' + d + '=' + I.n(q.a) + '$, alors $' + d + s + '0$.', 'Donc $' + q.u + s + q.v + '$.']);
    },
    consigne: function (q) {
      const I = MEP.ineg, f = q.a + '/' + q.b;
      if (q.genre < 3) return [I.para('Complète par le bon terme : « positif » ou « négatif ».'), I.para(q.genre === 1 ? 'Sachant que $π>3$, donne le signe de $π−3$ :' : 'Sachant que $π>3,14$, donne le signe de $3,14−π$ :', null, 'bilan')];
      return [I.para('Complète par le bon symbole de comparaison : =, < ou >.')].concat(q.genre === 3 ? [I.para('À l’aide d’une calculatrice, on constate que $' + f + '−√' + q.x + '>0$.'), I.para('Compare : $' + f + '$ … $√' + q.x + '$', null, 'bilan')]
        : q.genre === 4 ? [I.para('Sachant que $' + q.u + I.op(q.a) + '>0$, compare : $' + I.n(-q.a) + '$ … $' + q.u + '$', null, 'bilan')]
        : [I.para('Sachant que $' + q.u + '−' + q.v + '=' + I.n(q.a) + '$, compare : $' + q.u + '$ … $' + q.v + '$', null, 'bilan')]);
    },
    saisie: function (q) { return q.genre < 3 ? { type: 'choix', colonnes: 2, choix: [['positif', 'positif'], ['négatif', 'négatif']] } : { type: 'choix', colonnes: 3, choix: [['<', '<'], ['=', '='], ['>', '>']] }; },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Pour comparer deux nombres $m$ et $n$, on regarde le signe de leur différence $m−n$.'), I.liste([
        'Si $m−n>0$, alors $m>n$. Et si $m>n$, alors $m−n>0$.', 'Si $m−n<0$, alors $m<n$. Et si $m<n$, alors $m−n<0$.', 'Si $m−n=0$, alors $m=n$.']),
      I.para('Exemple : si $t+20>0$, alors $t−(−20)>0$, donc $t>−20$. On peut aussi écrire $−20<t$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
