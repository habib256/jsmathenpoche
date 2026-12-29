/*
 * 5N5s4ex7.js — « Utiliser le mouvement uniforme »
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
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const jusqua = function (f, si) { return MEP.fractions.jusqua(f, si); };
  // x × y ÷ z, écrit en entier avec son résultat (toujours décimal).
  const quatre = function (x, y, z) { return T(x) + ' × ' + T(y) + ' ÷ ' + T(z) + ' = ' + T(MEP.nb(x).fois(y).divise(z)); };
  const duree = function (min) { return MEP.problemes6N5.duree(min); };
  // Une question : v, distance parcourue pendant l'unité un (1 h ou 60 min, 1 s) ; x et t, distance et durée du parcours ; quoi : ce que l'on cherche
  // u : unités de la distance et de la durée du tableau ; fin : unité écrite après la réponse
  const probleme = function (tirer, texte, u, un, quoi, fin) {
    return {
      tirer: tirer,
      texte: function (q) { return texte(q).concat('Réponse : {reponse} ' + fin); },
      reponses: function (q) { return { reponse: [q[quoi], 'Ta réponse'] }; },
      tableau: function (q) {
        const parcours = [q.x, q.t], unite = [q.v, un];
        return { lignes: ['Distance (' + u[0] + ')', 'Durée (' + u[1] + ')'], colonnes: quoi === 'v' ? [parcours, unite] : [unite, parcours], cherche: [{ v: 'a2', x: 'a2', t: 'b2' }[quoi]] };
      },
      dire: function (q) {
        const l = ['Le mouvement est uniforme : la distance est proportionnelle à la durée.'];
        if (un === 60) l.push('1 h = 60 min' + (q.t > 60 && quoi !== 't' ? ' et ' + duree(q.t) + ' = ' + q.t + ' min' : '') + '.');
        l.push(quoi === 'v' ? 'Distance parcourue en ' + un + ' ' + u[1] + ' : ' + (un === 1 ? T(q.x) + ' ÷ ' + q.t + ' = ' + T(q.v) : quatre(q.x, un, q.t)) + '. La réponse est ' + T(q.v) + ' ' + fin + '.'
          : quoi === 'x' ? 'Distance parcourue en ' + q.t + ' ' + u[1] + ' : ' + (un === 1 ? T(q.v) + ' × ' + q.t + ' = ' + T(q.x) : quatre(q.v, q.t, un)) + '. La réponse est ' + T(q.x) + ' ' + fin + '.'
          : 'Durée pour parcourir ' + T(q.x) + ' ' + u[0] + ' : ' + (un === 1 ? T(q.x) + ' ÷ ' + T(q.v) + ' = ' + q.t : quatre(q.x, un, q.v)) + '. La réponse est ' + T(q.t) + ' ' + fin + '.');
        return l;
      }
    };
  };
  const heures = function (v, h) { return { v: v, t: h, x: v * h }; };
  const minutes = function (v, t) { return { v: v, t: t, x: MEP.nb(v).fois(t).divise(60) }; };
  const KM = ['km', 'min'];

  const PROBLEMES = [
    probleme(function (alea) { return heures(5 * alea.entier(4, 7), alea.entier(2, 6)); }, function (q) { return ['Un cycliste a parcouru ' + q.x + ' km d’un mouvement uniforme, à la vitesse constante de ' + q.v + ' km par heure.', 'Quelle a été la durée du parcours ?']; }, ['km', 'h'], 1, 't', 'h'),
    probleme(function (alea) { return heures(15 * alea.entier(10, 14), alea.entier(2, 5)); }, function (q) { return ['Un train qui roule d’un mouvement uniforme a parcouru ' + q.x + ' km en ' + q.t + ' h.', 'Quelle distance a-t-il parcourue en une heure ?']; }, ['km', 'h'], 1, 'v', 'km'),
    probleme(function (alea) { return heures(alea.entier(12, 18), 10 * alea.entier(1, 5)); }, function (q) { return ['Un cheval au galop parcourt, à allure régulière, ' + q.x + ' m en ' + q.t + ' s.', 'Quelle distance parcourt-il par seconde ?']; }, ['m', 's'], 1, 'v', 'm'),
    probleme(function (alea) { return heures(10 * alea.entier(8, 13), alea.entier(2, 5)); }, function (q) { return ['Un automobiliste a roulé d’un mouvement uniforme pendant ' + q.t + ' h, à la vitesse constante de ' + q.v + ' km par heure.', 'Quelle distance a-t-il parcourue ?']; }, ['km', 'h'], 1, 'x', 'km'),
    probleme(function (alea) { return minutes(alea.entier(4, 6), 15 * alea.entier(1, 2)); }, function (q) { return ['Un randonneur marche à la vitesse constante de ' + q.v + ' km par heure.', 'Combien de temps met-il pour parcourir ' + T(q.x) + ' km ?']; }, KM, 60, 't', 'min'),
    probleme(function (alea) { return minutes(6 * alea.entier(3, 7), alea.un([2, 3, 4, 5, 6, 10, 12])); }, function (q) { return ['Un cycliste parcourt, à vitesse constante, un circuit de ' + T(q.x) + ' km en ' + q.t + ' min.', 'Quelle distance parcourt-il en une heure ?']; }, KM, 60, 'v', 'km'),
    probleme(function (alea) { return minutes(15 * alea.entier(10, 14), 4 * alea.entier(20, 50)); }, function (q) { return ['Un train qui roule d’un mouvement uniforme a parcouru ' + T(q.x) + ' km à la vitesse de ' + q.v + ' km par heure.', 'Quelle a été la durée du trajet, en minutes ?']; }, KM, 60, 't', 'min'),
    probleme(function (alea) { return minutes(alea.entier(4, 6), 60 * alea.entier(1, 3) + 30); }, function (q) { return ['Un randonneur marche à la vitesse constante de ' + q.v + ' km par heure.', 'Quelle distance parcourt-il en ' + duree(q.t) + ' ?']; }, KM, 60, 'x', 'km'),
    probleme(function (alea) { return minutes(d(5 * alea.entier(8, 10), 1), 6 * alea.entier(2, 8)); }, function (q) { return ['Un escargot avance d’un mouvement uniforme. Il parcourt ' + T(q.v) + ' m par heure.', 'Quelle distance parcourt-il en ' + q.t + ' min ?']; }, ['m', 'min'], 60, 'x', 'm'),
    probleme(function (alea) { return minutes(8 * alea.entier(10, 16), 60 * alea.entier(1, 3) + 15 * alea.entier(1, 3)); }, function (q) { return ['Un automobiliste a parcouru, à vitesse constante, ' + T(q.x) + ' km en ' + duree(q.t) + '.', 'Quelle distance parcourt-il chaque heure ?']; }, KM, 60, 'v', 'km')
  ];

  const exo = {
    id: '5N5s4ex7',
    titre: 'Utiliser le mouvement uniforme',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', tBien: 'Le tableau est bien rempli, mais ta réponse est fausse !', tPlace: 'Les nombres de l’énoncé sont bien placés dans le tableau, mais ta réponse est fausse !', tIncomplet: 'Faux ! Tu peux compléter le tableau pour t’aider !', tVide: 'Faux ! Tu peux utiliser le tableau !', tFaux: 'Faux ! Ton tableau est mal rempli !' },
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
      zone.append(p('Quand un mouvement est uniforme, la vitesse ne change pas : la distance parcourue est proportionnelle à la durée.'), p('« 90 km par heure » veut dire : 90 km parcourus en 1 h, c’est-à-dire en 60 min.'),
        p('Exemple : un bus roule à 90 km par heure. Quelle distance parcourt-il en 20 min ?'), MEP.grandeurs.montrer([['Distance (km)', '90', '?'], ['Durée (min)', '60', '20']]),
        liste(['Les durées doivent être dans la même unité : on écrit 1 h = 60 min.', '20 = 60 ÷ 3, donc 90 ÷ 3 = 30. Ou bien : 90 × 20 ÷ 60 = 30.', 'Le bus parcourt 30 km.']), p('Pour une durée en heures et minutes, change d’abord d’unité : 1 h 20 min = 60 min + 20 min = 80 min.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
