/*
 * 3N1s1ex4.js — « Diviseurs, différences, sommes »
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
    id: '3N1s1ex4',
    titre: 'Diviseurs, différences, sommes',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut compléter toutes les réponses !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // a = n × u et b = n × v ; question 5 : cas général, avec des lettres.
    tirer: function (numero, alea) {
      if (numero === 5) return { numero: 5 };
      let n, u, v;
      do { n = alea.entier(3, 9); u = alea.entier(2, 9); v = alea.entier(2, 9); } while (u - v < 2 || n === u - v);
      return { numero: numero, n: n, u: u, v: v, signe: numero % 2 ? '+' : '−', a: n * u, b: n * v, c: numero % 2 ? u + v : u - v };
    },
    attendu: function (q) {
      if (q.numero === 5) {
        const o = {}, L = { choix: [['n', 'n'], ['k', 'k'], ['k’', 'k’']], invite: '…' };
        ['n', 'n', 'k', 'k’', 'k', 'k’', 'k', 'k’', 'k', 'k’'].forEach(function (v, i) { o['l' + (i + 1)] = [v, 'Lettre ' + (i + 1), L]; });
        o.fin = ['oui', 'Conclusion', { choix: [['oui', 'divise'], ['non', 'ne divise pas']], invite: '…' }];
        return o;
      }
      const e = 'Facteur ';
      return { u: [q.u, e + '1'], v: [q.v, e + '2'], c: [q.u, e + '3'], d: [q.v, e + '4'], e: [q.u, e + '5'], f: [q.v, e + '6'], g: [q.c, e + '7'],
        fin: ['oui', 'Conclusion', { choix: [['oui', q.n + ' divise ' + q.a + ' ' + q.signe + ' ' + q.b], ['non', q.n + ' ne divise pas ' + q.a + ' ' + q.signe + ' ' + q.b]], boutons: true }] };
    },
    // Dans une somme, l'ordre des deux termes est libre.
    normaliser: function (q, r) {
      const o = Object.assign({}, r), paires = q.numero === 5 ? [['l3', 'l4'], ['l5', 'l6']] : q.signe === '+' ? [['c', 'd'], ['e', 'f']] : [], s = exo.solution(q);
      paires.forEach(function (p) { if (r[p[0]] === s[p[1]] && r[p[1]] === s[p[0]]) { o[p[0]] = s[p[0]]; o[p[1]] = s[p[1]]; } });
      return o;
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, n = q.n, s = q.signe;
      const l = q.numero === 5 ? ['De façon générale, si un nombre entier n divise deux nombres entiers a et b, alors on peut écrire (k et k’ sont des nombres entiers) :',
        'a = k × {l1} et b = k’ × {l2}', 'a + b = n × {l3} + n × {l4} = n × ( {l5} + {l6} )', 'a − b = n × {l7} − n × {l8} = n × ( {l9} − {l10} )', 'Donc n {fin} a + b et a − b.']
        : [n + ' divise ' + q.a + ' puisque ' + q.a + ' = ' + n + ' × {u}', n + ' divise ' + q.b + ' puisque ' + q.b + ' = ' + n + ' × {v}', n + ' divise-t-il ' + q.a + ' ' + s + ' ' + q.b + ' ?',
          q.a + ' ' + s + ' ' + q.b + ' = ' + n + ' × {c} ' + s + ' ' + n + ' × {d}', '= ' + n + ' × ( {e} ' + s + ' {f} )', '= ' + n + ' × {g}', 'Donc :'];
      const petit = function (nom) { return A.petit(champ, nom); };
      return A.ps(l, petit).concat(q.numero === 5 ? [] : [champ('fin')]);
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) { return MEP.arithmetique3N1.juger(exo.normaliser(q, r), exo.attendu(q)).code; },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(exo.normaliser(q, r), exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    autresJustes: function (q) {
      const s = exo.solution(q);
      return q.numero === 5 ? [Object.assign({}, s, { l3: 'k’', l4: 'k' })] : q.signe === '+' ? [Object.assign({}, s, { c: s.d, d: s.c, e: s.f, f: s.e })] : [];
    },
    exemples: function (q) {
      const s = exo.solution(q), l = MEP.arithmetique3N1.exemples(exo.attendu(q)).concat([[Object.assign({}, s, { fin: 'non' }), 'faux']]);
      if (q.numero === 5) l.push([Object.assign({}, s, { l9: 'k’', l10: 'k' }), 'faux']);
      else if (q.signe === '−') l.push([Object.assign({}, s, { c: s.d, d: s.c }), 'faux']);
      return l;
    },
    explication: function (q) {
      const n = q.n, s = q.signe;
      return MEP.arithmetique3N1.ps(q.numero === 5 ? ['a = k × n et b = k’ × n', 'a + b = n × k + n × k’ = n × (k + k’)', 'a − b = n × k − n × k’ = n × (k − k’)', 'k + k’ et k − k’ sont des nombres entiers, donc n divise a + b et a − b.']
        : [q.a + ' = ' + n + ' × ' + q.u + ' et ' + q.b + ' = ' + n + ' × ' + q.v + '.', q.a + ' ' + s + ' ' + q.b + ' = ' + n + ' × ' + q.u + ' ' + s + ' ' + n + ' × ' + q.v + ' = ' + n + ' × (' + q.u + ' ' + s + ' ' + q.v + ') = ' + n + ' × ' + q.c + '.', 'Donc ' + n + ' divise ' + q.a + ' ' + s + ' ' + q.b + '.']);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Un nombre divise un nombre entier quand on peut écrire ce dernier comme un produit de deux entiers dont l’un est ce diviseur.'),
        A.p('Exemple : 13 divise 143 et 52, car 143 = 13 × 11 et 52 = 13 × 4. On met 13 en facteur :'),
        A.ul(['143 + 52 = 13 × 11 + 13 × 4 = 13 × (11 + 4) = 13 × 15 ;', '143 − 52 = 13 × 11 − 13 × 4 = 13 × (11 − 4) = 13 × 7.']),
        A.p('Avec des lettres, on fait de même : le diviseur commun est le facteur commun. Dans une différence, garde l’ordre des deux termes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
