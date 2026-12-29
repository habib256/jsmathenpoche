/*
 * 6N5s0ex3.js — « Problèmes de comparaison »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function (min) { return MEP.problemes6N5.duree(min); };
  const C = function (min) { return MEP.problemes6N5.heure(min); };

  const PROBLEMES = [
    {
      texte: function () { return ['Trois trains ont chacun parcouru 240 km.', MEP.problemes6N5.liste(['Le Goéland a mis 1 h 30 min.', 'Le Mistral a mis 2 h.', 'L’Hirondelle a mis 1 h.']), 'Quel est le train le plus rapide ?']; },
      choix: function () { return [['g', 'le Goéland'], ['m', 'le Mistral'], ['h', 'l’Hirondelle']]; }, bonne: function () { return 'h'; },
      dire: function () { return 'Les trois trains parcourent la même distance. Le plus rapide est celui qui met le moins de temps : l’Hirondelle, avec 1 h.'; }
    },
    { // Aigle : d km en t min ; Gazelle : 2d km en 2t − 30 min, à 320 km/h au plus
      tirer: function (alea) { return MEP.fractions.jusqua(function () { const n = alea.entier(10, 30); return { d: 10 * n, t: alea.entier(3 * n, 6 * n) }; }, function (q) { return 120 * q.d <= 320 * (2 * q.t - 30); }); },
      texte: function (q) { return [MEP.problemes6N5.liste(['Le train Aigle parcourt ' + q.d + ' km en ' + H(q.t) + '.', 'Le train Gazelle parcourt ' + 2 * q.d + ' km en ' + H(2 * q.t - 30) + '.']), 'Quel est le train le plus rapide ?']; },
      choix: function () { return [['a', 'l’Aigle'], ['g', 'la Gazelle'], ['e', 'les deux trains vont à la même vitesse']]; }, bonne: function () { return 'g'; },
      dire: function (q) {
        return ['Solution 1 : ' + 2 * q.d + ' = 2 × ' + q.d + '. À la même vitesse, l’Aigle mettrait 2 fois plus de temps pour parcourir ' + 2 * q.d + ' km, soit ' + H(2 * q.t) + '. La Gazelle met seulement ' + H(2 * q.t - 30) + ' : elle est plus rapide.',
          'Solution 2 : à la même vitesse, la Gazelle mettrait 2 fois moins de temps pour ' + q.d + ' km, soit ' + H(q.t - 15) + '. L’Aigle met ' + H(q.t) + ' : il est plus lent.'];
      }
    },
    { // n1 et n2 : minutes par kilomètre
      tirer: function (alea) { return { d: alea.entier(8, 15), a: alea.entier(4, 6), b: alea.entier(4, 6) }; },
      texte: function (q) { return ['Laurence et Alice font de la course à pied. Chacune court à vitesse régulière.', MEP.problemes6N5.liste(['Laurence parcourt ' + q.d + ' km en ' + q.d * q.a + ' min.', 'Alice parcourt ' + (q.d - 3) + ' km en ' + (q.d - 3) * q.b + ' min.']), 'Qui court le plus vite ?']; },
      choix: function () { return [['l', 'Laurence'], ['a', 'Alice'], ['e', 'elles courent aussi vite l’une que l’autre']]; }, bonne: function (q) { return q.a < q.b ? 'l' : q.a > q.b ? 'a' : 'e'; },
      dire: function (q) {
        const e = q.d - 3;
        return 'On compare les temps mis pour 1 km. Laurence : ' + q.d * q.a + ' ÷ ' + q.d + ' = ' + q.a + ', donc ' + q.a + ' min. Alice : ' + e * q.b + ' ÷ ' + e + ' = ' + q.b + ', donc ' + q.b + ' min. ' +
          (q.a === q.b ? 'Elles mettent le même temps : elles courent aussi vite l’une que l’autre.' : (q.a < q.b ? 'Laurence' : 'Alice') + ' met moins de temps pour 1 km : c’est elle qui court le plus vite.');
      }
    },
    { // h : départ de Joël, en minutes depuis minuit ; e : retard de Patrice au départ
      tirer: function (alea) { return { h: 5 * alea.entier(108, 204), e: 5 * alea.entier(2, 6) }; },
      texte: function (q) { return [MEP.problemes6N5.liste(['Joël part à ' + C(q.h) + '. Son trajet en bus, long de 10 km, dure 30 min.', 'Patrice part à ' + C(q.h + q.e) + '. Son trajet à vélo, long de 5 km, dure 15 min.']), 'Ils vont au même endroit. Qui arrive le premier ?']; },
      choix: function () { return [['j', 'Joël'], ['p', 'Patrice'], ['e', 'ils arrivent en même temps']]; }, bonne: function (q) { return q.e > 15 ? 'j' : q.e < 15 ? 'p' : 'e'; },
      dire: function (q) {
        return ['On calcule l’heure d’arrivée de chacun. Les distances ne servent pas ici.', 'Joël : ' + C(q.h) + ' + 30 min = ' + C(q.h + 30) + '.', 'Patrice : ' + C(q.h + q.e) + ' + 15 min = ' + C(q.h + q.e + 15) + '.',
          q.e === 15 ? 'Ils arrivent en même temps.' : (q.e > 15 ? 'Joël' : 'Patrice') + ' arrive le premier.'];
      }
    },
    { // d : distance de la fourmi rouge, en cm ; la noire fait 3d en deux fois plus de temps
      tirer: function (alea) { const d = 100 * alea.entier(1, 2) + 10 * alea.entier(1, 3); return { d: d, t: 3 * d / 5 }; },
      texte: function (q) { return ['Deux fourmis marchent à vitesse régulière.', MEP.problemes6N5.liste(['La fourmi noire parcourt ' + MEP.decimal(3 * q.d, 2).texte() + ' m en ' + 2 * q.t + ' s.', 'La fourmi rouge parcourt ' + MEP.decimal(q.d, 2).texte() + ' m en ' + q.t + ' s.']), 'Quelle est la fourmi la plus rapide ?']; },
      choix: function () { return [['n', 'la fourmi noire'], ['r', 'la fourmi rouge'], ['e', 'les deux fourmis vont à la même vitesse']]; }, bonne: function () { return 'n'; },
      dire: function (q) {
        const n = MEP.decimal(3 * q.d, 2).texte(), r = MEP.decimal(q.d, 2);
        return ['Solution 1 : ' + 2 * q.t + ' = 2 × ' + q.t + '. En ' + 2 * q.t + ' s, la fourmi rouge parcourrait 2 × ' + r.texte() + ' = ' + r.fois(2).texte() + ', donc ' + r.fois(2).texte() + ' m. La noire parcourt ' + n + ' m : elle est plus rapide.',
          'Solution 2 : ' + n + ' = 3 × ' + r.texte() + '. Pour parcourir ' + n + ' m, la fourmi rouge mettrait 3 × ' + q.t + ' = ' + 3 * q.t + ', donc ' + 3 * q.t + ' s. La noire met ' + 2 * q.t + ' s : elle est plus rapide.'];
      }
    }
  ];

  const exo = {
    id: '6N5s0ex3',
    titre: 'Problèmes de comparaison',
    questions: 5,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Pour comparer deux vitesses, on se ramène à la même distance, ou à la même durée.'), p('Exemple : Hugo parcourt 6 km en 20 min. Rose parcourt 12 km en 50 min.'),
        liste(['12 km, c’est 2 fois plus que 6 km. À la même vitesse, Hugo mettrait 2 fois plus de temps : 40 min.', 'Pour la même distance, Rose met 50 min. Hugo met moins de temps : il est plus rapide.']),
        p('Pour des distances quelconques, on peut chercher le temps mis pour 1 km : 24 min pour 4 km, c’est 6 min pour 1 km.'), p('Rappel : 1 h = 60 min. Lis bien ce que l’on demande : une vitesse, ou une heure d’arrivée ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
