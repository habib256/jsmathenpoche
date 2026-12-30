/*
 * 4N6s3ex4.js — « Calculer le temps »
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
  const hm = function (s) { return MEP.n6.hm(s); };
  const COURT = { formes: [['min', 's'], ['min'], ['s']] }, LONG = { formes: [['h', 'min'], ['h'], ['min']] };
  const quotient = function (a, b) { return MEP.nb(a).divise(b); };
  // valeur(q) : durée en secondes
  const probleme = function (tirer, texte, valeur, forme, dire) { return { tirer: tirer, texte: function (q) { return texte(q).concat('Réponse : {reponse}'); }, reponses: function (q) { return { reponse: [valeur(q), 'Ta réponse', 'duree', forme] }; }, dire: dire }; };
  // Tableau : distance v pendant la durée une, distance D pendant la durée cherchée t.
  const croix = function (grandeurs, une, v, D, t) { return ['On peut aussi utiliser un tableau de proportionnalité :', MEP.n6.tableau(grandeurs, [[une, v], ['?', D]]), T(D) + ' × ' + T(une) + ' ÷ ' + T(v) + ' = ' + T(t) + '.']; };
  const KM = ['Durée (min)', 'Distance (km)'];


  const PROBLEMES = [
    probleme(function (alea) { const t = 5 * alea.entier(8, 11); return { t: t, v: t % 10 ? 8 : 7 }; }, function (q) { return ['Un cheval au galop a parcouru ' + q.t * q.v + ' m à la vitesse moyenne de ' + q.v + ' m/s.', 'Combien de temps lui a-t-il fallu pour parcourir cette distance ?']; }, function (q) { return q.t; }, COURT,
      function (q) { return ['t = d ÷ v : ' + q.t * q.v + ' ÷ ' + q.v + ' = ' + q.t + '. Le cheval a galopé pendant ' + q.t + ' s.'].concat(croix(['Durée (s)', 'Distance (m)'], 1, q.v, q.t * q.v, q.t)); }),
    probleme(function (alea) { return { v: alea.entier(28, 32), t: alea.un([12, 15]) }; }, function (q) { return ['Le collège de Christelle est à ' + T(quotient(q.v * q.t, 60)) + ' km de chez elle. Elle y va en cyclomoteur, à la vitesse moyenne de ' + q.v + ' km/h.', 'Combien de temps lui faut-il pour aller au collège ?']; }, function (q) { return 60 * q.t; }, LONG,
      function (q) { const D = quotient(q.v * q.t, 60), h = T(quotient(q.t, 60)); return ['t = d ÷ v : ' + T(D) + ' ÷ ' + q.v + ' = ' + h + '. La durée est ' + h + ' h.', h + ' h = ' + h + ' × 60 min = ' + q.t + ' min. Christelle met ' + q.t + ' min.'].concat(croix(KM, 60, q.v, D, q.t)); }),
    // distance en mètres, durée en secondes, vitesse en km/h
    probleme(function (alea) { const c = alea.un([[400, 45, 32], [1000, 180, 20], [800, 144, 20], [1500, 360, 15]]); return { D: c[0], t: c[1], v: c[2] }; }, function (q) { return ['Simon a couru ' + T(q.D) + ' m à la vitesse moyenne de ' + q.v + ' km/h.', 'Quelle est la durée de sa course ?']; }, function (q) { return q.t; }, COURT,
      function (q) { const k = T(MEP.decimal(q.D, 3)), h = T(quotient(q.t, 3600)); return [T(q.D) + ' m = ' + k + ' km.', 't = d ÷ v : ' + k + ' ÷ ' + q.v + ' = ' + h + '. La durée est ' + h + ' h.', h + ' h = ' + h + ' × 3 600 s = ' + q.t + ' s' + (q.t < 60 ? '' : ' = ' + hm(q.t)) + '. Simon a couru pendant ' + hm(q.t) + '.'].concat(croix(['Durée (s)', 'Distance (m)'], 3600, 1000 * q.v, q.D, q.t)); }),
    probleme(function (alea) { return { v: 5 * alea.entier(15, 19), t: 60 * alea.entier(2, 5) + 15 * alea.entier(1, 3) }; }, function (q) { return ['Cyprien a parcouru ' + T(quotient(q.v * q.t, 60)) + ' km en voiture, à la vitesse moyenne de ' + q.v + ' km·h⁻¹ (km/h).', 'Pendant combien de temps a-t-il roulé ?']; }, function (q) { return 60 * q.t; }, LONG,
      function (q) { const D = quotient(q.v * q.t, 60), m = q.t % 60, h = (q.t - m) / 60, x = T(quotient(m, 60)); return ['t = d ÷ v : ' + T(D) + ' ÷ ' + q.v + ' = ' + T(quotient(q.t, 60)) + '. La durée est ' + T(quotient(q.t, 60)) + ' h.', 'On convertit : ' + h + ' h + ' + x + ' h, et ' + x + ' × 60 min = ' + m + ' min. Cyprien a roulé pendant ' + hm(60 * q.t) + '.'].concat(croix(KM, 60, q.v, D, q.t)); }),
    probleme(function (alea) { const D = alea.un([15, 20, 21, 30, 42]); return { D: D, t: D < 22 ? 60 + 20 * alea.entier(1, 2) : D === 30 ? 160 : 200 + 25 * alea.entier(0, 1) }; }, function (q) { return ['Pour une course sur route de ' + q.D + ' km, la vitesse moyenne de François a été de ' + T(quotient(60 * q.D, q.t)) + ' km/h.', 'Combien de temps lui a-t-il fallu pour parcourir les ' + q.D + ' km ?']; }, function (q) { return 60 * q.t; }, LONG,
      function (q) { const v = quotient(60 * q.D, q.t); return ['t = d ÷ v. En heures, t = ' + q.D + ' ÷ ' + T(v) + '. En minutes, on multiplie par 60 :', q.D + ' × 60 ÷ ' + T(v) + ' = ' + q.t + '. François a mis ' + q.t + ' min, c’est-à-dire ' + hm(60 * q.t) + '.', 'Avec un tableau de proportionnalité :', MEP.n6.tableau(KM, [[60, v], ['?', q.D]])]; })
  ];

  const exo = {
    id: '4N6s3ex4',
    titre: 'Calculer le temps',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'deroulement', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Si un nombre est nul, écris 0 ou choisis une autre forme.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', soixante: 'La durée est la bonne, mais mal écrite : 60 min font 1 h, et 60 s font 1 min !' },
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
      zone.append(p(['La vitesse moyenne v est le quotient de la distance d par la durée t. On en déduit la durée : ', MEP.fractions.ensemble(['t = ', MEP.fraction('d', 'v'), '.'])]),
        p('Les unités doivent aller ensemble : avec une vitesse en km/h, il faut une distance en kilomètres. On obtient une durée en heures.'),
        p('Exemple 1 : 576 m à 12 m/s. 576 ÷ 12 = 48, donc la durée est 48 s.'),
        p('Exemple 2 : 28 km à 12 km/h.'), liste(['En heures, la durée est 28 ÷ 12, qui n’est pas un nombre décimal.', 'On multiplie par 60 pour l’avoir en minutes : 28 × 60 ÷ 12 = 140.', 'La durée est 140 min, ou 2 h 20 min.']),
        p('On peut aussi utiliser un tableau de proportionnalité :'), MEP.n6.tableau(['Durée (min)', 'Distance (km)'], [['60', '12'], ['?', '28']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
