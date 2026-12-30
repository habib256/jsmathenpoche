/*
 * 3N1s1ex1.js — « Division euclidienne »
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
    id: '3N1s1ex1',
    titre: 'Division euclidienne',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !', autre: 'Cette égalité est vraie mais ne correspond pas à la division euclidienne demandée !' },
    messages: { faux: 'Faux !' },
    // genre : 1 reste (posée), 2 dividende (posée), 3 reste (égalité), 4 dividende (égalité), 5 diviseur (posée), 6 quotient et reste (posée), 7 quotient et reste (égalité)
    tirer: function (numero, alea) {
      const genre = numero < 7 ? numero : numero === 7 ? 6 : 7;
      if (genre === 2 || genre === 4) {
        const q = alea.entier(7, 15), b = alea.entier(9, 20), r = alea.entier(5, 8);
        return { genre: genre, a: b * q + r, b: b, q: q, r: r };
      }
      const a = alea.entier(50, 399), b = alea.entier(5, 25);
      return { genre: genre, a: a, b: b, q: (a - a % b) / b, r: a % b };
    },
    attendu: function (q) {
      const t = { r: [q.r, 'Reste'], a: [q.a, 'Dividende'], b: [q.b, 'Diviseur'], q: [q.q, 'Quotient'] }, o = {};
      [['r'], ['a'], ['r'], ['a'], ['b'], ['q', 'r'], ['q', 'r']][q.genre - 1].forEach(function (n) { o[n] = t[n]; });
      return o;
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, att = exo.attendu(q), c = function (n) { return att[n] ? champ(n) : q[n]; }, t = function (n) { return att[n] ? '{' + n + '}' : q[n]; };
      if (q.genre === 1 || q.genre === 2 || q.genre === 5 || q.genre === 6) return [A.p('Complète la division euclidienne suivante :'), A.posee(c('a'), c('b'), c('q'), c('r'))];
      return A.ps(['Complète l’égalité suivante, correspondant à ' + (q.genre === 4 ? 'une division euclidienne par ' + q.b : 'la division euclidienne de ' + q.a + ' par ' + q.b) + ' :',
        t('a') + ' = ' + q.b + ' × ' + t('q') + ' + ' + t('r')], champ);
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) {
      const c = MEP.arithmetique3N1.juger(r, exo.attendu(q)).code;
      return c === 'faux' && q.genre === 7 && q.b * Number(r.q) + Number(r.r) === q.a ? 'autre' : c;
    },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(q.genre === 7 ? [[{ q: String(q.q - 1), r: String(q.r + q.b) }, 'autre']] : []); },
    explication: function (q) {
      const l = ['Effectuer la division euclidienne de a par b, c’est trouver deux nombres entiers positifs q et r tels que a = b × q + r et r < b.',
        'Ici, on a bien ' + q.a + ' = ' + q.b + ' × ' + q.q + ' + ' + q.r + ' et ' + q.r + ' < ' + q.b + '.'];
      if (q.genre === 5) l.push('Donc ' + q.b + ' × ' + q.q + ' = ' + q.a + ' − ' + q.r + ' = ' + (q.a - q.r) + ' et le diviseur est ' + (q.a - q.r) + ' ÷ ' + q.q + ' = ' + q.b + '.');
      return MEP.arithmetique3N1.ps(l);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Effectuer la division euclidienne de 500 par 23, c’est écrire 500 = 23 × 21 + 17, avec un reste plus petit que le diviseur : 17 < 23.'), A.posee(500, 23, 21, 17),
        A.ul(['500 est le dividende : on le retrouve en calculant 23 × 21 + 17.', '23 est le diviseur : on le retrouve en calculant (500 − 17) ÷ 21.', '21 est le quotient et 17 est le reste : 500 − 23 × 21 = 17.']),
        A.p('L’égalité 500 = 23 × 20 + 40 est vraie, mais ce n’est pas la division euclidienne : 40 est plus grand que 23.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
