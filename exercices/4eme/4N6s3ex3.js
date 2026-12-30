/*
 * 4N6s3ex3.js — « Calculer la distance »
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
  // Correction par le tableau : distance D parcourue en une heure (ou en une seconde), puis en une durée t
  const croix = function (grandeurs, une, D, t, r, signe) {
    return ['On peut aussi utiliser un tableau de proportionnalité :', MEP.n6.tableau(grandeurs, [[une, D], [t, '?']]), T(D) + ' × ' + T(t) + ' ÷ ' + T(une) + ' ' + (signe || '=') + ' ' + T(r) + '.'];
  };

  const PROBLEMES = [
    {
      tirer: function (alea) { const t = 5 * alea.entier(7, 10); return { t: t, v: t % 10 ? 8 : 7 }; },
      texte: function (q) { return ['La vitesse moyenne d’un cheval au galop est ' + q.v + ' m/s.', 'Quelle distance parcourt-il en ' + q.t + ' s ?', 'Réponse : {reponse} m']; },
      reponses: function (q) { return { reponse: [q.v * q.t] }; },
      dire: function (q) { return ['d = v × t : ' + q.v + ' × ' + q.t + ' = ' + q.v * q.t + '. Le cheval parcourt ' + q.v * q.t + ' m.'].concat(croix(['Durée (s)', 'Distance (m)'], 1, q.v, q.t, q.v * q.t)); }
    },
    {
      tirer: function (alea) { return { v: alea.entier(28, 32), t: alea.un([12, 15]) }; },
      texte: function (q) { return ['Christelle a mis ' + q.t + ' min pour aller au collège en cyclomoteur. Sa vitesse moyenne a été de ' + q.v + ' ' + KMH + ' (km/h).', 'Quelle distance a-t-elle parcourue ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [MEP.nb(q.v * q.t).divise(60)] }; },
      dire: function (q) { const D = MEP.nb(q.v * q.t).divise(60), h = T(MEP.nb(q.t).divise(60)); return [q.t + ' min = ' + q.t + ' ÷ 60 h = ' + h + ' h.', 'd = v × t : ' + q.v + ' × ' + h + ' = ' + T(D) + '. Christelle a parcouru ' + T(D) + ' km.'].concat(croix(['Durée (min)', 'Distance (km)'], 60, q.v, q.t, D)); }
    },
    { // distance en mètres, durée en secondes ; la vitesse est toujours 20 km/h
      tirer: function (alea) { const c = alea.un([[1500, 270], [800, 144], [1000, 180]]); return { D: c[0], t: c[1], v: 20 }; },
      texte: function (q) { return ['Pendant une course, la vitesse moyenne de Simon a été de ' + q.v + ' km/h. Il a mis ' + q.t + ' s.', 'Quelle distance, en mètres, a-t-il parcourue ?', 'Réponse : {reponse} m']; },
      reponses: function (q) { return { reponse: [q.D] }; },
      dire: function (q) { const k = T(d(q.D, 3)), h = T(MEP.nb(q.t).divise(3600)); return ['On convertit : ' + q.t + ' s = ' + q.t + ' ÷ 3 600 h = ' + h + ' h.', 'd = v × t : ' + q.v + ' × ' + h + ' = ' + k + '. Simon a parcouru ' + k + ' km, c’est-à-dire ' + T(q.D) + ' m.'].concat(croix(['Durée (s)', 'Distance (m)'], 3600, 1000 * q.v, q.t, q.D)); }
    },
    {
      tirer: function (alea) { return { v: 5 * alea.entier(15, 19), h: alea.entier(2, 5), m: 15 * alea.entier(1, 3) }; },
      texte: function (q) { return ['Cyprien a roulé en voiture pendant ' + q.h + ' h ' + q.m + ' min à la vitesse moyenne de ' + q.v + ' km/h.', 'Quelle distance a-t-il parcourue ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [MEP.nb(q.v * (60 * q.h + q.m)).divise(60)] }; },
      dire: function (q) { const t = 60 * q.h + q.m, D = MEP.nb(q.v * t).divise(60), h = T(MEP.nb(t).divise(60)); return [q.h + ' h ' + q.m + ' min = ' + q.h + ' h + ' + q.m + ' ÷ 60 h = ' + h + ' h.', 'd = v × t : ' + q.v + ' × ' + h + ' = ' + T(D) + '. Cyprien a parcouru ' + T(D) + ' km.'].concat(croix(['Durée (min)', 'Distance (km)'], 60, q.v, t, D)); }
    },
    { // v : vitesse arrondie, en dixièmes de km/h
      tirer: function (alea) { const D = alea.un([15, 20, 21, 30, 42]), t = 60 * (D < 22 ? 1 : D === 30 ? 2 : 3) + alea.un([20, 40, 50]); return { t: t, v: Math.floor((1200 * D + t) / (2 * t)) }; },
      texte: function (q) { return ['François a mis ' + (q.t - q.t % 60) / 60 + ' h ' + q.t % 60 + ' min pour terminer une course sur route. Sa vitesse moyenne a été de ' + T(d(q.v, 1)) + ' km/h.', 'Quelle distance a-t-il parcourue ? Si nécessaire, arrondis ta réponse à l’unité.', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(q.v * q.t, 600, 0)] }; },
      pieges: function (q) { return MEP.n6.approches(q.v * q.t, 600, 0, 1); },
      dire: function (q) {
        const r = MEP.n6.arrondi(q.v * q.t, 600, 0), juste = q.v * q.t % 600 === 0, s = juste ? '=' : '≈', p = MEP.n6.arrondi(q.v * q.t, 600, 2);
        return [(q.t - q.t % 60) / 60 + ' h ' + q.t % 60 + ' min = ' + q.t + ' min, c’est-à-dire ' + q.t + ' ÷ 60 h.', ['d = v × t = ' + T(d(q.v, 1)) + ' × ', MEP.fractions.fr(q.t, 60), ' ' + (p.fois(600).egale(q.v * q.t) ? '=' : '≈') + ' ' + T(p) + '. François a parcouru ' + (juste ? '' : 'environ ') + T(r) + ' km.']].concat(croix(['Durée (min)', 'Distance (km)'], 60, d(q.v, 1), q.t, r, s));
      }
    }
  ];

  const exo = {
    id: '4N6s3ex3',
    titre: 'Calculer la distance',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', exces: 'Tu as donné la valeur approchée à 1 km près par excès !', defaut: 'Tu as donné la valeur approchée à 1 km près par défaut !', rang: 'Tu as arrondi au dixième, et non à l’unité !' },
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
      zone.append(p(['La vitesse moyenne v est le quotient de la distance d par la durée t : ', MEP.fractions.ensemble(['v = ', MEP.fraction('d', 't'), '.']), ' Donc d = v × t.']), p('Les unités doivent aller ensemble : avec une vitesse en km/h, il faut une durée en heures. On obtient une distance en kilomètres.'),
        p('Exemple 1 : à 12 m/s pendant 48 s, on parcourt 12 × 48 = 576, soit 576 m.'), p('Exemple 2 : à 18 km/h pendant 1 h 30 min.'), liste(['1 h 30 min = 1 h + 30 ÷ 60 h = 1,5 h.', '18 × 1,5 = 27, donc on parcourt 27 km.']),
        p('On peut aussi utiliser un tableau de proportionnalité, avec 1 h = 60 min = 3 600 s :'), MEP.n6.tableau(['Durée (min)', 'Distance (km)'], [['60', '18'], ['90', '?']]), p('18 × 90 ÷ 60 = 27.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
