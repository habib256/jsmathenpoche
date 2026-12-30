/*
 * 4N6s3ex2.js — « Calculer la vitesse »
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
  const KMH = 'km·h⁻¹';
  // Correction par le tableau : durée t (dans l'unité u) et distance D, puis une durée d'une heure (ou d'une seconde)
  const croix = function (grandeurs, t, D, une, v, signe) {
    return ['On peut aussi utiliser un tableau de proportionnalité :', MEP.n6.tableau(grandeurs, [[t, D], [une, '?']]), T(D) + ' × ' + T(une) + ' ÷ ' + T(t) + ' ' + (signe || '=') + ' ' + T(v) + '.'];
  };

  const PROBLEMES = [
    {
      tirer: function (alea) { const t = 5 * alea.entier(7, 10); return { t: t, v: t % 10 ? 8 : 7 }; },
      texte: function (q) { return ['Un cheval au galop met ' + q.t + ' s pour parcourir ' + q.t * q.v + ' m.', 'Quelle est sa vitesse moyenne en m/s ?', 'Réponse : {reponse} m/s']; },
      reponses: function (q) { return { reponse: [q.v] }; },
      dire: function (q) { return ['v = d ÷ t : ' + q.t * q.v + ' ÷ ' + q.t + ' = ' + q.v + '. La vitesse moyenne du cheval est ' + q.v + ' m/s.'].concat(croix(['Durée (s)', 'Distance (m)'], q.t, q.t * q.v, 1, q.v)); }
    },
    {
      tirer: function (alea) { return { v: alea.entier(28, 32), t: alea.un([12, 15]) }; },
      texte: function (q) { return ['Christelle va au collège en cyclomoteur. Elle met ' + q.t + ' min pour parcourir ' + T(MEP.nb(q.v * q.t).divise(60)) + ' km.', 'Quelle est sa vitesse moyenne en ' + KMH + ' (km/h) ?', 'Réponse : {reponse} ' + KMH]; },
      reponses: function (q) { return { reponse: [q.v] }; },
      dire: function (q) { const D = MEP.nb(q.v * q.t).divise(60), h = T(MEP.nb(q.t).divise(60)); return [q.t + ' min = ' + q.t + ' ÷ 60 h = ' + h + ' h.', 'v = d ÷ t : ' + T(D) + ' ÷ ' + h + ' = ' + q.v + '. La vitesse moyenne de Christelle est ' + q.v + ' ' + KMH + '.'].concat(croix(['Durée (min)', 'Distance (km)'], q.t, D, 60, q.v)); }
    },
    { // distance en mètres, durée en secondes, vitesse en km/h
      tirer: function (alea) { const c = alea.un([[400, 45, 32], [800, 180, 16], [1000, 180, 20]]); return { D: c[0], t: c[1], v: c[2] }; },
      texte: function (q) { return ['Simon court ' + T(q.D) + ' m en ' + q.t + ' s.', 'Quelle est sa vitesse moyenne en km/h ?', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [q.v] }; },
      dire: function (q) { const k = T(d(q.D, 3)), h = T(MEP.nb(q.t).divise(3600)); return ['On convertit : ' + T(q.D) + ' m = ' + k + ' km et ' + q.t + ' s = ' + q.t + ' ÷ 3 600 h = ' + h + ' h.', 'v = d ÷ t : ' + k + ' ÷ ' + h + ' = ' + q.v + '. La vitesse moyenne de Simon est ' + q.v + ' km/h.'].concat(croix(['Durée (s)', 'Distance (m)'], q.t, q.D, 3600, 1000 * q.v), 'En une heure, ' + T(1000 * q.v) + ' m : c’est ' + q.v + ' km/h.'); }
    },
    {
      tirer: function (alea) { return { v: 5 * alea.entier(15, 19), h: alea.entier(2, 5), m: 15 * alea.entier(1, 3) }; },
      texte: function (q) { return ['Cyprien a mis ' + q.h + ' h ' + q.m + ' min pour parcourir ' + T(MEP.nb(q.v * (60 * q.h + q.m)).divise(60)) + ' km en voiture.', 'Quelle est sa vitesse moyenne en km/h ?', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [q.v] }; },
      dire: function (q) { const t = 60 * q.h + q.m, D = MEP.nb(q.v * t).divise(60), h = T(MEP.nb(t).divise(60)); return [q.h + ' h ' + q.m + ' min = ' + q.h + ' h + ' + q.m + ' ÷ 60 h = ' + h + ' h.', 'v = d ÷ t : ' + T(D) + ' ÷ ' + h + ' = ' + q.v + '. La vitesse moyenne de Cyprien est ' + q.v + ' km/h.'].concat(croix(['Durée (min)', 'Distance (km)'], t, D, 60, q.v)); }
    },
    {
      tirer: function (alea) { return { h: alea.entier(2, 3), m: alea.un([20, 40, 50]) }; },
      texte: function (q) { return ['François a couru un marathon (42 km environ) en ' + q.h + ' h ' + q.m + ' min.', 'Quelle est sa vitesse moyenne en km/h ? Prends 42 km pour la distance. Si nécessaire, arrondis ta réponse au dixième.', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(2520, 60 * q.h + q.m, 1)] }; },
      pieges: function (q) { return MEP.n6.approches(2520, 60 * q.h + q.m, 1, 0); },
      dire: function (q) { const t = 60 * q.h + q.m, v = MEP.n6.arrondi(2520, t, 1), juste = 25200 % t === 0; return [q.h + ' h ' + q.m + ' min = ' + t + ' min, c’est-à-dire ' + t + ' ÷ 60 h.', ['v = d ÷ t = 42 ÷ ', MEP.fractions.fr(t, 60), ' = 42 × 60 ÷ ' + t + (juste ? ' = ' : ' ≈ ') + T(v) + '. La vitesse moyenne de François est ' + (juste ? '' : 'environ ') + T(v) + ' km/h.']].concat(croix(['Durée (min)', 'Distance (km)'], t, 42, 60, v, juste ? '=' : '≈')); }
    }
  ];

  const exo = {
    id: '4N6s3ex2',
    titre: 'Calculer la vitesse',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', exces: 'Tu as donné la valeur approchée à 0,1 près par excès !', defaut: 'Tu as donné la valeur approchée à 0,1 près par défaut !', rang: 'Tu as arrondi à l’unité !' },
    liste: PROBLEMES,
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
      zone.append(p(['La vitesse moyenne v est le quotient de la distance d par la durée t : ', MEP.fractions.ensemble(['v = ', MEP.fraction('d', 't'), '.'])]), p('L’unité de vitesse dépend des unités de distance et de durée. Avec des kilomètres et des heures, on obtient des km/h, qui s’écrivent aussi km·h⁻¹. Avec des mètres et des secondes, on obtient des m/s, ou m·s⁻¹.'),
        p('Exemple 1 : 576 m en 48 s. 576 ÷ 48 = 12, donc la vitesse moyenne est 12 m/s.'), p('Exemple 2 : 27 km en 1 h 30 min.'), liste(['1 h 30 min = 1 h + 30 ÷ 60 h = 1,5 h.', '27 ÷ 1,5 = 18, donc la vitesse moyenne est 18 km/h.']),
        p('On peut aussi chercher la distance parcourue en 1 h, c’est-à-dire en 60 min ou en 3 600 s :'), MEP.n6.tableau(['Durée (min)', 'Distance (km)'], [['90', '27'], ['60', '?']]), p('27 × 60 ÷ 90 = 18.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
