/*
 * 4N6s1ex7.js — « Échelle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const fr = function (a, b) { return MEP.fractions.fr(a, b); };
  // Cartes des trois dernières questions : s dixièmes de centimètre représentent r kilomètres, donc 1 cm représente e kilomètres ;
  // villes : largeurs réelles possibles, en kilomètres
  const CARTES = [{ s: 25, r: 10, e: 4, villes: [4, 8] }, { s: 25, r: 20, e: 8, villes: [8] }, { s: 50, r: 20, e: 4, villes: [8] }, { s: 50, r: 50, e: 10, villes: [5, 10] }];
  const segment = function (c) { return 'un segment de ' + T(d(c.s, 1)) + ' cm représente ' + c.r + ' km dans la réalité'; };
  const parCentimetre = function (q) { return ['Échelle ', fr(1, q.e * 100000), ' : 1 cm sur la carte représente ' + T(q.e * 100000) + ' cm dans la réalité, c’est-à-dire ' + q.e + ' km.']; };

  const PROBLEMES = [
    { // de la carte à la réalité
      tirer: function (alea) { return { e: alea.un([2, 5]), n: alea.entier(8, 19) }; },
      texte: function (q) { return [['Mathieu utilise une carte routière à l’échelle ', fr(1, q.e * 100000), '.'], 'Quelle distance réelle représentent ' + q.n + ' cm sur cette carte ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [q.n * q.e] }; },
      dire: function (q) { return [parCentimetre(q), q.n + ' × ' + q.e + ' = ' + q.n * q.e + ' : ' + q.n + ' cm sur la carte représentent ' + q.n * q.e + ' km.']; }
    },
    { // de la réalité à la carte ; n : dixièmes de centimètre
      tirer: function (alea) { return { e: alea.un([2, 5]), n: 10 * alea.entier(4, 9) + 5 }; },
      texte: function (q) { return [['Deux villages sont distants de ' + T(d(q.n * q.e, 1)) + ' km. Quelle distance les sépare sur une carte à l’échelle ', fr(1, q.e * 100000), ' ?'], 'Réponse : {reponse} cm']; },
      reponses: function (q) { return { reponse: [d(q.n, 1)] }; },
      dire: function (q) { return [parCentimetre(q), T(d(q.n * q.e, 1)) + ' ÷ ' + q.e + ' = ' + T(d(q.n, 1)) + ' : sur la carte, la distance est ' + T(d(q.n, 1)) + ' cm.']; }
    },
    {
      tirer: function (alea, partie) { return Object.assign({}, partie.serie[0]); },
      texte: function (q) { return ['Sur une carte, ' + segment(q) + '. Quelle distance réelle sépare deux villages distants de ' + T(d(q.carte, 1)) + ' cm sur cette carte ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [d(q.carte * q.e, 1)] }; },
      dire: function (q) { const k = T(d(q.carte, 1).divise(d(q.s, 1))); return [T(d(q.carte, 1)) + ' ÷ ' + T(d(q.s, 1)) + ' = ' + k + ', donc ' + T(d(q.carte, 1)) + ' cm, c’est ' + k + ' × ' + T(d(q.s, 1)) + ' cm.', 'Donc ' + k + ' × ' + q.r + ' = ' + T(d(q.carte * q.e, 1)) + ' : la distance réelle est ' + T(d(q.carte * q.e, 1)) + ' km.']; }
    },
    {
      tirer: function (alea, partie) { return Object.assign({}, partie.serie[0]); },
      texte: function (q) { return ['Sur la même carte, ' + segment(q) + '. Une ville a une largeur réelle de ' + q.ville + ' km. Quelle est sa largeur sur cette carte ?', 'Réponse : {reponse} cm']; },
      reponses: function (q) { return { reponse: [MEP.nb(q.ville).divise(q.e)] }; },
      dire: function (q) { const k = T(MEP.nb(q.ville).divise(q.r)), v = T(MEP.nb(q.ville).divise(q.e)); return [q.ville + ' ÷ ' + q.r + ' = ' + k + ', donc ' + q.ville + ' km, c’est ' + k + ' × ' + q.r + ' km.', 'Donc ' + k + ' × ' + T(d(q.s, 1)) + ' = ' + v + ' : sur la carte, la largeur de la ville est ' + v + ' cm.']; }
    },
    {
      tirer: function (alea, partie) { return Object.assign({}, partie.serie[0]); },
      texte: function (q, champ) { return ['Sur la même carte, ' + segment(q) + '. Calcule l’échelle de cette carte. Écris-la sous la forme d’une fraction de numérateur 1.', ['Échelle : ', MEP.fraction(champ('num'), champ('den'))]]; },
      reponses: function (q) { return { num: [1, 'Numérateur de l’échelle'], den: [q.e * 100000, 'Dénominateur de l’échelle'] }; },
      juger: function (q, r) { const n = MEP.lireNombre(r.num).valeur; return n.signe() > 0 && !n.egale(1) && MEP.lireNombre(r.den).valeur.egale(n.fois(q.e * 100000)) ? 'forme' : ''; },
      exemples: function (q) { return [[{ num: '10', den: MEP.saisi(q.e * 1000000) }, 'forme'], [{ num: MEP.saisi(d(q.s, 1)), den: MEP.saisi(q.r * 100000) }, 'forme'], [{ num: '0', den: '0' }, 'e2']]; },
      dire: function (q) { const s = T(d(q.s, 1)); return [q.r + ' km = ' + T(q.r * 100000) + ' cm : ' + s + ' cm sur la carte représentent ' + T(q.r * 100000) + ' cm dans la réalité.', T(q.r * 100000) + ' ÷ ' + s + ' = ' + T(q.e * 100000) + ' : 1 cm sur la carte représente ' + T(q.e * 100000) + ' cm.', ['L’échelle est donc ', fr(1, q.e * 100000), '.']]; }
    }
  ];

  const exo = {
    id: '4N6s1ex7',
    titre: 'Échelle',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', forme: 'Ta fraction est juste, mais il faut l’écrire avec le numérateur 1 !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    preparer: function (alea) { const c = alea.un(CARTES); return [{ s: c.s, r: c.r, e: c.e, carte: 5 * alea.entier(4, 9) * 2 + 5, ville: alea.un(c.villes) }]; },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Les distances sur une carte sont proportionnelles aux distances réelles.'),
        liste([['Une échelle de ', fr(1, 25000), ' signifie que 1 cm sur la carte représente 25 000 cm dans la réalité.'], 'On convertit ensuite : 1 km = 100 000 cm, donc 25 000 cm = 0,25 km.', '8 cm sur la carte représentent 8 × 0,25 = 2, soit 2 km. Pour représenter 3 km, il faut 3 ÷ 0,25 = 12, soit 12 cm.']),
        p('Quand on connaît un segment de la carte et la distance réelle qui lui correspond, on utilise un tableau de proportionnalité. Exemple : 6 cm représentent 21 km ; que représentent 7,4 cm ?'),
        MEP.n6.tableau(['Distance sur la carte (cm)', 'Distance réelle (km)'], [['6', '21'], ['7,4', '?']]), p('21 × 7,4 ÷ 6 = 25,9 : 7,4 cm représentent 25,9 km.'),
        p('Pour calculer une échelle, on écrit les deux distances dans la même unité. Exemple : 10 cm sur un plan représentent 500 cm.'), p(['Échelle : ', fr(10, 500), ' = ', fr(1, 50)]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
