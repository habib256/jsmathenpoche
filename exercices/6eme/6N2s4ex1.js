/*
 * 6N2s4ex1.js — « Vocabulaire sur la division »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = ['dividende', 'diviseur', 'quotient', 'reste'];

  const exo = {
    id: '6N2s4ex1',
    titre: 'Vocabulaire sur la division',
    essais: 1,
    modules: ['choix', 'champs', 'nombres'],
    // Questions 1 à 3 : trouver un nombre ; 4 à 6 : le nommer ; 7 et 8 : placer deux nombres ; 9 et 10 : les quatre.
    preparer: function (alea) {
      const paires = alea.melange(NOMS); // la question 8 prend les deux noms que la question 7 n'a pas pris
      return alea.parmi(3, NOMS).concat(alea.parmi(3, NOMS), [paires.slice(0, 2), paires.slice(2), alea.melange(NOMS), alea.melange(NOMS)]);
    },
    tirer: function (numero, alea, partie) {
      const v = {};
      do {
        v.dividende = alea.entier(19, 999);
        v.diviseur = alea.entier(3, 99);
        v.reste = v.dividende % v.diviseur;
        v.quotient = (v.dividende - v.reste) / v.diviseur;
      } while (v.quotient <= 1 || v.quotient === v.diviseur || v.quotient === v.reste);
      const s = partie.serie[numero - 1];
      return { genre: numero < 4 ? 'montrer' : numero < 7 ? 'nommer' : 'placer', noms: [].concat(s), v: v, ordre: alea.melange(NOMS) };
    },
    remarques: {
      vide: function (q) { return { montrer: 'Il faut choisir un nombre de la division !', nommer: 'Il faut choisir une réponse !', placer: 'Il faut compléter la division !' }[q.genre]; },
      incomplet: 'Réponse incomplète !', zeros: 'Supprime les zéros inutiles !'
    },
    verifier: function (q, reponse) {
      if (q.genre !== 'placer') return !reponse ? 'vide' : reponse === q.noms[0] ? 'juste' : 'faux';
      const lus = q.noms.map(function (n) { return reponse[n]; }), remplis = lus.filter(function (t) { return t; });
      if (remplis.length < lus.length) return remplis.length ? 'incomplet' : 'vide';
      if (lus.some(function (t) { return /^0\d/.test(t); })) return 'zeros';
      return q.noms.every(function (n) { return reponse[n] === String(q.v[n]); }) ? 'juste' : 'faux';
    },
    solution: function (q) {
      if (q.genre !== 'placer') return q.noms[0];
      return q.noms.reduce(function (r, n) { r[n] = String(q.v[n]); return r; }, {});
    },
    explication: function (q) {
      const v = q.v;
      return 'On divise ' + v.dividende + ' (le dividende) par ' + v.diviseur + ' (le diviseur). On trouve ' + v.quotient + ' (le quotient) et il reste ' + v.reste + ' (le reste) : ' +
        v.dividende + ' = ' + v.diviseur + ' × ' + v.quotient + ' + ' + v.reste + '.';
    },
    // Division posée : dividende et diviseur en haut, quotient sous le diviseur, reste en bas à gauche.
    potence: function (cellule) {
      const h = MEP.html, ligne = function (a, b, classe) { return h('tr', {}, [h('td', {}, a), h('td', { 'class': classe }, b)]); };
      return h('table', { 'class': 'operation potence', role: 'presentation' }, [ligne(cellule('dividende'), cellule('diviseur'), 'diviseur'),
        ligne('…', cellule('quotient'), 'quotient'), ligne(cellule('reste'), '', 'diviseur')]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, imprime = function (n) { return String(q.v[n]); };
      if (q.genre === 'montrer') return [h('p', {}, ['Repère le ', h('strong', {}, q.noms[0]), ' dans cette division, puis choisis-le.']), exo.potence(imprime)];
      if (q.genre === 'nommer') return [exo.potence(imprime), h('p', {}, ['Dans cette division, le nombre ', h('strong', {}, imprime(q.noms[0])), ' est le ', champ('reponse')])];
      return [h('p', {}, 'Complète la division avec les indications suivantes :'),
        h('ul', {}, q.noms.map(function (n) { return h('li', {}, 'le ' + n + ' est ' + q.v[n]); })),
        exo.potence(function (n) { return q.noms.indexOf(n) < 0 ? imprime(n) : champ(n); })];
    },
    saisie: function (q) {
      if (q.genre === 'montrer') return { type: 'choix', colonnes: 4, choix: q.ordre.map(function (n) { return [n, String(q.v[n])]; }) };
      if (q.genre === 'nommer') return { type: 'champs', champs: { reponse: { etiquette: 'Nom de ce nombre', choix: NOMS.map(function (n) { return [n, n]; }) } } };
      const champs = {};
      NOMS.forEach(function (n) { if (q.noms.indexOf(n) >= 0) champs[n] = { etiquette: n[0].toUpperCase() + n.slice(1) }; });
      return { type: 'champs', touches: '1234567890'.split(''), max: 4, champs: champs };
    },
    exemples: function (q) {
      if (q.genre !== 'placer') return [];
      const s = exo.solution(q), a = q.noms[0], b = q.noms[1], avec = function (x, y) { const r = Object.assign({}, s); r[a] = x; r[b] = y; return r; };
      return [[avec(s[b], s[a]), 'faux'], [avec('0' + s[a], s[b]), 'zeros'], [avec('', s[b]), 'incomplet']];
    },
    aide: function (zone) {
      const h = MEP.html, v = { dividende: ['844', 'dividende'], diviseur: ['76', 'diviseur'], quotient: ['11', 'quotient'], reste: ['8', 'reste'] };
      zone.append(h('p', {}, 'Voici la division de 844 par 76 :'),
        exo.potence(function (n) { return v[n][0] + ' : ' + v[n][1]; }),
        h('ul', {}, ['Le dividende est le nombre que l’on divise.', 'Le diviseur est le nombre par lequel on divise.', 'Le quotient est le résultat : 76 est contenu 11 fois dans 844.',
          'Le reste est ce qui reste à la fin. Il est toujours plus petit que le diviseur.'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, '844 = 76 × 11 + 8'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
