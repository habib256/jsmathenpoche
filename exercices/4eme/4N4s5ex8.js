/*
 * 4N4s5ex8.js — « Âges »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CHIFFRES = ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
  const PARTS = ['', '', '', 'tiers', 'quart', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième'];
  const part = function (b) { return b === 2 ? 'la moitié' : 'le ' + PARTS[b]; };
  const MULTIPLES = ['', '', 'le double', 'le triple', 'le quadruple', 'le quintuple'];
  // Pour chaque question : la personne, l'énoncé, les expressions (la première est la bonne) et la correction. Entre accolades : un calcul.
  const PROBLEMES = {
    1: function (q) {
      return { qui: 'd’Annie', enonce: 'Paulette a ' + q.a + ' ans de plus qu’Annie.', e: ['x - ' + q.a, 'x + ' + q.a, q.a + 'x'],
        dire: ['Annie a ' + q.a + ' ans de moins que Paulette.'] };
    },
    2: function (q) {
      return { qui: 'de Maurice', enonce: 'L’âge de Maurice est égal aux ' + CHIFFRES[q.a] + ' ' + PARTS[q.b] + (q.b > 3 ? 's' : '') + ' de l’âge de Paulette.',
        e: ['(' + q.a + ' × x) ÷ ' + q.b, '(' + q.a + ' ÷ x) × ' + q.b, '(' + q.b + ' × x) ÷ ' + q.a],
        dire: ['Prendre une fraction d’une quantité, c’est multiplier cette quantité par la fraction : on multiplie par ' + q.a + ' et on divise par ' + q.b + '.'] };
    },
    3: function (q) {
      return { qui: 'd’Alphonse', enonce: 'Il y a ' + CHIFFRES[q.a] + ' ans, Alphonse avait ' + part(q.b) + ' de l’âge qu’avait alors Paulette.',
        e: ['(x - ' + q.a + ') ÷ ' + q.b + ' + ' + q.a, '(x + ' + q.a + ') ÷ ' + q.b + ' + ' + q.a, '(x + ' + q.a + ') ÷ ' + q.b + ' - ' + q.a],
        dire: ['Il y a ' + CHIFFRES[q.a] + ' ans, Paulette avait ', 'x - ' + q.a, ' ans et Alphonse avait ', '(x - ' + q.a + ') ÷ ' + q.b, ' ans. Aujourd’hui, Alphonse a ' + q.a + ' ans de plus.'] };
    },
    4: function (q) {
      return { qui: 'de Josette', enonce: 'Dans ' + CHIFFRES[q.a] + ' ans, Josette aura ' + MULTIPLES[q.b] + ' de l’âge qu’aura alors Paulette.',
        e: ['(x + ' + q.a + ') × ' + q.b + ' - ' + q.a, '(x + ' + q.a + ') × ' + q.b + ' + ' + q.a, '(x - ' + q.a + ') × ' + q.b + ' - ' + q.a],
        dire: ['Dans ' + CHIFFRES[q.a] + ' ans, Paulette aura ', 'x + ' + q.a, ' ans et Josette aura ', '(x + ' + q.a + ') × ' + q.b, ' ans. Aujourd’hui, Josette a ' + q.a + ' ans de moins.'] };
    },
    5: function (q) {
      return { qui: 'de Léa', enonce: 'Il y a ' + CHIFFRES[q.a] + ' ans, Léa avait ' + part(q.b) + ' de l’âge qu’aura Paulette dans ' + CHIFFRES[q.c] + ' ans.',
        e: ['(x + ' + q.c + ') ÷ ' + q.b + ' + ' + q.a, '(x + ' + q.c + ') ÷ ' + q.b + ' - ' + q.a, '(x - ' + q.c + ') ÷ ' + q.b + ' + ' + q.a],
        dire: ['Dans ' + CHIFFRES[q.c] + ' ans, Paulette aura ', 'x + ' + q.c, ' ans. Il y a ' + CHIFFRES[q.a] + ' ans, Léa avait donc ', '(x + ' + q.c + ') ÷ ' + q.b, ' ans. Aujourd’hui, Léa a ' + q.a + ' ans de plus.'] };
    }
  };

  const exo = {
    id: '4N4s5ex8',
    titre: 'Âges',
    questions: 5,
    essais: 1,
    modules: ['choix', 'exercices/communs/4N4litteral'],
    tirer: function (numero, alea) {
      const t = MEP.litteral.jusqua(function () {
        return { a: numero === 1 ? alea.entier(2, 21) : alea.entier(2, 9), b: numero === 2 ? alea.entier(3, 8) : numero === 4 ? alea.entier(2, 5) : alea.entier(2, 9), c: alea.entier(2, 9) };
      }, function (t) {
        // Question 5 : pour c = a × b, les deux expressions fausses seraient égales.
        return numero === 2 ? MEP.litteral.pgcd(t.a, t.b) === 1 : numero !== 5 || t.c !== t.a * t.b;
      });
      return Object.assign({ numero: numero, ordre: alea.melange(['juste', 'f1', 'f2']) }, t);
    },
    remarques: { vide: 'Il faut choisir une réponse !' },
    verifier: function (q, r) { return !r ? 'vide' : r === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      const p = PROBLEMES[q.numero](q), E = MEP.litteral.E;
      return p.dire.map(function (t, i) { return i % 2 ? E(t) : t; }).concat(' L’âge ' + p.qui + ', en années, est ', E(p.e[0]), '.');
    },
    consigne: function (q) {
      const L = MEP.litteral, p = PROBLEMES[q.numero](q);
      return [L.p(['Aujourd’hui, Paulette a ', L.E('x'), ' ans. ' + p.enonce]), L.p(['Parmi les expressions suivantes, choisis celle qui donne l’âge ' + p.qui + ' aujourd’hui, en années, en fonction de ', L.E('x'), ' :'])];
    },
    saisie: function (q) {
      const e = PROBLEMES[q.numero](q).e, t = { juste: e[0], f1: e[1], f2: e[2] };
      return { type: 'choix', choix: q.ordre.map(function (n) { return [n, MEP.litteral.E(t[n])]; }) };
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('Écris d’abord l’âge de chacun à la date dont parle l’énoncé. Reviens ensuite à aujourd’hui : d’une date à l’autre, tout le monde vieillit du même nombre d’années.'),
        L.p(['Exemple 1 : Éva a ', E('x'), ' ans. Yan a les onze dixièmes de l’âge d’Éva. L’âge de Yan est ', E('{11/10} × x'), ', c’est-à-dire ', E('(11 × x) ÷ 10'), '.']),
        L.p(['Exemple 2 : Michel a ', E('x'), ' ans. Dans 12 ans, Odile aura six fois l’âge qu’aura Michel.']),
        L.liste([['Dans 12 ans, Michel aura ', E('x + 12'), ' ans.'], ['Dans 12 ans, Odile aura ', E('(x + 12) × 6'), ' ans.'], ['Aujourd’hui, Odile a 12 ans de moins : ', E('(x + 12) × 6 - 12'), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
