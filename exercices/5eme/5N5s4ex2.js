/*
 * 5N5s4ex2.js — « Conversions de durées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  // Une grande unité et la petite, 60 fois plus petite.
  const UNITES = [['min', 's'], ['h', 'min']], NOMS = { h: 'heure', min: 'minute' };
  // texte(q, u) : l'égalité à compléter
  const probleme = function (tirer, texte, reponse, dire) {
    return {
      tirer: function (alea) { const q = tirer(alea); q.u = alea.entier(0, 1); return q; },
      texte: function (q) { return ['Complète :', texte(q, UNITES[q.u])]; }, reponses: function (q) { return { reponse: [reponse(q)] }; }, dire: function (q) { return dire(q, UNITES[q.u]); }
    };
  };
  const RAPPEL = function (u) { return '1 ' + u[0] + ' = 60 ' + u[1] + '. '; };
  // Fraction de dénominateur den ; entiers : plus grand nombre d'unités entières ; restes : numérateur au-delà ; u : unités
  const fraction = function (den, tirer, u) {
    return {
      tirer: tirer,
      texte: function (q) { return ['Complète :', [MEP.fractions.fr(q.n, den), ' ' + u[0] + ' = {reponse} ' + u[1]]]; },
      reponses: function (q) { return { reponse: [60 / den * q.n] }; },
      dire: function (q) {
        const r = 60 / den * q.n;
        return den === 60 ? ['Un soixantième de minute, c’est 1 s. ', MEP.fractions.fr(q.n, 60), ' min, c’est donc ' + q.n + ' s.'].reduce(function (l, x) { l[0].push(x); return l; }, [[]])
          : [[RAPPEL(u), MEP.fractions.fr(1, den), ' ' + u[0] + ', c’est 60 ÷ ' + den + ' = ' + 60 / den + ', donc ' + 60 / den + ' ' + u[1] + '.'], [MEP.fractions.fr(q.n, den), ' ' + u[0] + ', c’est ' + q.n + ' × ' + 60 / den + ' = ' + r + ', donc ' + r + ' ' + u[1] + '.']];
      }
    };
  };

  const PROBLEMES = [
    probleme(function (alea) { return { n: alea.entier(5, 45) }; }, function (q, u) { return q.n + ' × 60 ' + u[1] + ' = {reponse} ' + u[0]; }, function (q) { return q.n; },
      function (q, u) { return '60 ' + u[1] + ' = 1 ' + u[0] + ', donc ' + q.n + ' × 60 ' + u[1] + ' = ' + q.n + ' × 1 ' + u[0] + ' = ' + q.n + ' ' + u[0] + '.'; }),
    probleme(function (alea) { return { n: alea.entier(3, 23) }; }, function (q, u) { return T(60 * q.n) + ' ' + u[1] + ' = {reponse} ' + u[0]; }, function (q) { return q.n; },
      function (q, u) { return RAPPEL(u) + T(60 * q.n) + ' ÷ 60 = ' + q.n + ', donc ' + q.n + ' ' + u[0] + '.'; }),
    { tirer: function (alea) { return { n: alea.entier(3, 23) }; }, texte: function (q) { return ['Complète :', T(3600 * q.n) + ' s = {reponse} h']; }, reponses: function (q) { return { reponse: [q.n] }; }, dire: function (q) { return '1 h = 3 600 s. ' + T(3600 * q.n) + ' ÷ 3 600 = ' + q.n + ', donc ' + q.n + ' h.'; } },
    probleme(function (alea) { return { n: 100 * alea.entier(0, 10) + 25 * alea.entier(1, 3) }; }, // n centièmes
      function (q, u) { return T(d(q.n, 2)) + ' ' + u[0] + ' = {reponse} ' + u[1]; }, function (q) { return d(60 * q.n, 2); }, function (q, u) { const r = T(d(60 * q.n, 2)); return RAPPEL(u) + T(d(q.n, 2)) + ' × 60 = ' + r + ', donc ' + r + ' ' + u[1] + '.'; }),
    probleme(function (alea) { return { n: 10 * alea.entier(0, 10) + alea.entier(1, 9) }; }, // n dixièmes
      function (q, u) { return T(6 * q.n) + ' ' + u[1] + ' = {reponse} ' + u[0]; }, function (q) { return d(q.n, 1); }, function (q, u) { const r = T(d(q.n, 1)); return RAPPEL(u) + T(6 * q.n) + ' ÷ 60 = ' + r + ', donc ' + r + ' ' + u[0] + '.'; }),
    fraction(60, function (alea) { return { n: alea.entier(2, 59) }; }, UNITES[0]),
    fraction(2, function (alea) { return { n: 2 * alea.entier(0, 5) + 1 }; }, UNITES[1]),
    fraction(4, function (alea) { return { n: 4 * alea.entier(0, 5) + alea.entier(1, 3) }; }, UNITES[0]),
    fraction(3, function (alea) { return { n: 3 * alea.entier(0, 5) + alea.entier(1, 2) }; }, UNITES[1]),
    fraction(5, function (alea) { return { n: 5 * alea.entier(0, 4) + alea.entier(1, 4) }; }, UNITES[0])
  ];

  const exo = {
    id: '5N5s4ex2',
    titre: 'Conversions de durées',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('À savoir : 1 h = 60 min, 1 min = 60 s et 1 h = 3 600 s.'), p('Exemples :'),
        liste(['Vers une unité plus petite, on multiplie. 1,2 h : 1,2 × 60 = 72, donc 72 min.', 'Vers une unité plus grande, on divise. 90 s : 90 ÷ 60 = 1,5, donc 1,5 min.', ['Avec une fraction : ', MEP.fractions.fr(1, 6), ' h, c’est 60 ÷ 6 = 10 min. Donc ', MEP.fractions.fr(7, 6), ' h, c’est 7 × 10 = 70 min.']]), p('Attention : 1,5 min, c’est 1 min et une moitié de minute. Ce n’est pas 1 min 5 s.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
