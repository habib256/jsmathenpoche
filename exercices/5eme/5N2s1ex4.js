/*
 * 5N2s1ex4.js — « Critères de divisibilité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DIVISEURS = [2, 3, 4, 5, 9, 10];
  // Trois listes de nombres, pour deux questions chacune : diviseur, puis diviseur plus exigeant.
  const LISTES = [[2, 4], [5, 10], [3, 9]];
  const CRITERES = {
    2: 'Si le chiffre des unités d’un nombre entier est égal à 0, 2, 4, 6 ou 8, alors ce nombre est divisible par 2.',
    5: 'Si le chiffre des unités d’un nombre entier est égal à 0 ou 5, alors ce nombre est divisible par 5.',
    3: 'Si la somme des chiffres d’un nombre entier est divisible par 3, alors ce nombre est divisible par 3.',
    4: 'Si un nombre est divisible par 2 et que le quotient obtenu est encore divisible par 2, alors ce nombre est divisible par 4.',
    10: 'Si un nombre est divisible par 5 et par 2, alors ce nombre est divisible par 10 et son chiffre des unités est 0.',
    9: 'Si la somme des chiffres d’un nombre est divisible par 9, alors ce nombre est divisible par 9.'
  };
  const POURQUOI = { 2: 'leur chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'leur chiffre des unités est 0 ou 5', 3: 'la somme de leurs chiffres est divisible par 3', 4: 'on peut les diviser deux fois par 2', 10: 'leur chiffre des unités est 0', 9: 'la somme de leurs chiffres est divisible par 9' };
  const chiffres = function (n) { return String(n).split('').map(Number); };
  const somme = function (n) { return chiffres(n).reduce(function (s, c) { return s + c; }, 0); };
  const croissant = function (l) { return l.slice().sort(function (a, b) { return a - b; }); };
  const enumerer = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };

  const exo = {
    id: '5N2s1ex4',
    titre: 'Critères de divisibilité',
    essais: 2,
    modules: ['choix', 'nombres'],
    remarques: { vide: function (q) { return q.genre === 'liste' ? 'Il faut sélectionner les nombres divisibles !' : 'Il faut choisir une réponse !'; } },
    messages: {
      oubli: function (q) { return q.genre === 'liste' ? 'Faux ! Tu as oublié au moins un nombre.' : 'Faux ! Tu as oublié au moins une bonne réponse.'; },
      trop: function (q) { return q.genre === 'liste' ? 'Faux ! Au moins un des nombres cochés ne convient pas.' : 'Faux ! Au moins une des réponses cochées ne convient pas.'; },
      faux: function (q) { return q.genre === 'liste' ? 'Faux ! Au moins un nombre coché ne convient pas, et tu en as oublié.' : 'Faux ! Au moins une réponse cochée ne convient pas, et tu en as oublié.'; }
    },
    preparer: function (alea) {
      const listes = LISTES.map(function (d) {
        const n = 8 + 2 * alea.entier(0, 4);
        let l, a, b;
        do {
          l = [];
          while (l.length < n) { const x = alea.entier(1, 99); if (l.indexOf(x) < 0) l.push(x); }
          a = l.filter(function (x) { return x % d[0] === 0; }).length;
          b = l.filter(function (x) { return x % d[1] === 0; }).length;
        } while (a < 3 || a > n - 3 || b < 1 || b >= a);
        return l;
      });
      // Quatre nombres de plus de 11, qui vérifient chacun un nombre différent de critères, de deux à cinq.
      let fin;
      const compte = function (x) { return DIVISEURS.filter(function (d) { return x % d === 0; }).length; };
      do {
        fin = [0, 1, 2, 3].map(function () { return Math.pow(2, alea.entier(0, 2)) * Math.pow(3, alea.entier(0, 2)) * Math.pow(5, alea.entier(0, 1)) * alea.entier(1, 9); });
      } while (fin.some(function (x, i) { return x < 12 || compte(x) < 2 || compte(x) > 5 || fin.some(function (y, j) { return j < i && compte(x) === compte(y); }); }));
      return { listes: listes, fin: fin };
    },
    tirer: function (numero, alea, partie) {
      if (numero > 6) return { genre: 'nombre', n: partie.serie.fin[numero - 7] };
      const i = Math.floor((numero - 1) / 2), suite = numero % 2 === 0;
      return { genre: 'liste', nombres: partie.serie.listes[i], d: LISTES[i][suite ? 1 : 0], avant: suite ? LISTES[i][0] : 0 };
    },
    solution: function (q) {
      return q.genre === 'liste' ? q.nombres.filter(function (n) { return n % q.d === 0; }).map(String) : DIVISEURS.filter(function (d) { return q.n % d === 0; }).map(String);
    },
    verifier: function (q, r) {
      if (!r || !r.length) return 'vide';
      const s = exo.solution(q), oubli = s.some(function (n) { return r.indexOf(n) < 0; }), trop = r.some(function (n) { return s.indexOf(n) < 0; });
      return oubli ? trop ? 'faux' : 'oubli' : trop ? 'trop' : 'juste';
    },
    explication: function (q) {
      if (q.genre === 'liste') {
        const l = croissant(exo.solution(q).map(Number)), un = l.length === 1;
        return un ? 'Un seul nombre de la liste est divisible par ' + q.d + ' : ' + l[0] + '. ' + { 4: 'On peut le diviser deux fois par 2', 10: 'Son chiffre des unités est 0', 9: 'La somme de ses chiffres est divisible par 9' }[q.d] + '.'
          : 'Les nombres divisibles par ' + q.d + ' sont : ' + enumerer(l) + '. En effet, ' + POURQUOI[q.d] + '.';
      }
      const n = q.n, u = n % 10, s = somme(n), l = [];
      l.push('Son chiffre des unités est ' + u + ' : ' + n + (n % 2 ? ' n’est pas divisible par 2, ni par 4, ni par 10' : ' est divisible par 2') + (n % 5 ? n % 2 ? ', ni par 5' : ', mais pas par 5' : n % 2 ? ', mais il est divisible par 5' : ', par 5 et par 10') + '.');
      if (n % 2 === 0) l.push(n + ' ÷ 2 = ' + n / 2 + ', qui est ' + (n % 4 ? 'impair : ' + n + ' n’est pas divisible par 4.' : 'pair : ' + n + ' est divisible par 4.'));
      l.push('La somme de ses chiffres est ' + chiffres(n).join(' + ') + ' = ' + s + ' : ' + n + (n % 9 === 0 ? ' est divisible par 3 et par 9.' : n % 3 === 0 ? ' est divisible par 3, mais pas par 9.' : ' n’est divisible ni par 3, ni par 9.'));
      return [MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t + ' '); }))];
    },
    consigne: function (q) {
      const h = MEP.html, p = function (c) { return h('p', {}, c); };
      if (q.genre === 'nombre') return p(['Pour le nombre ', h('strong', {}, String(q.n)), ', coche la bonne réponse, ou toutes les bonnes réponses.']);
      const l = [];
      if (q.avant) l.push(p('Voici tous les nombres de la liste qui sont divisibles par ' + q.avant + ' : ' + enumerer(croissant(q.nombres.filter(function (n) { return n % q.avant === 0; }))) + '.'));
      return l.concat(p(CRITERES[q.d]), p(['Dans la liste, coche ', h('strong', {}, 'tous'), ' les nombres divisibles par ' + q.d + '.']));
    },
    saisie: function (q) {
      return q.genre === 'liste' ? { type: 'cases', colonnes: 4, choix: q.nombres.map(function (n) { return [String(n), String(n)]; }) }
        : { type: 'cases', choix: DIVISEURS.map(function (d) { return [String(d), 'divisible par ' + d]; }) };
    },
    exemples: function (q) {
      const s = exo.solution(q), tous = (q.genre === 'liste' ? q.nombres : DIVISEURS).map(String), autres = tous.filter(function (n) { return s.indexOf(n) < 0; }), l = [];
      if (autres.length) l.push([s.concat(autres[0]), 'trop'], [[autres[0]], 'faux']);
      if (s.length > 1) l.push([s.slice(1), 'oubli']);
      return l;
    },
    aide: function (zone) {
      const h = MEP.html, li = function (t) { return h('li', {}, String(t).replace(/(\d) (?=\d{3})/g, function (m, c) { return c + String.fromCharCode(160); })); };
      zone.append(h('ul', {}, [
        li('Par 2 : le chiffre des unités est 0, 2, 4, 6 ou 8. 17 934 est divisible par 2, 84 625 ne l’est pas.'),
        li('Par 4 : les deux derniers chiffres forment un nombre divisible par 4. 17 944 se termine par 44, et 44 = 4 × 11 : il est divisible par 4. On peut aussi diviser deux fois de suite par 2.'),
        li('Par 5 : le chiffre des unités est 0 ou 5. Par 10 : le chiffre des unités est 0.'),
        li('Par 3 : la somme des chiffres est divisible par 3. Pour 17 934 : 1 + 7 + 9 + 3 + 4 = 24, et 24 = 3 × 8. Il est divisible par 3.'),
        li('Par 9 : la somme des chiffres est divisible par 9. 24 n’est pas divisible par 9, donc 17 934 non plus. Pour 14 625 : 1 + 4 + 6 + 2 + 5 = 18, et 18 = 9 × 2. Il est divisible par 9.')
      ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
