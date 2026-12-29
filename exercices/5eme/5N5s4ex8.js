/*
 * 5N5s4ex8.js — « Utiliser le mouvement uniforme (bis) »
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
  const heure = function (min) { return MEP.problemes6N5.heure(min); };
  const parcours = function (v, t) { return MEP.nb(v).fois(t).divise(60); }; // distance pour t minutes à v par heure
  const UNIFORME = 'Le mouvement est uniforme : la distance est proportionnelle à la durée. 1 h = 60 min.';
  const lignes = function (u) { return ['Distance (' + u + ')', 'Durée (min)']; };
  // Deux questions, posées dans un ordre au hasard (q.ordre) : [phrase, valeur, étiquette, unité, explication]
  const deux = function (tirer, enonce, u, questions, colonnes, cherche) {
    const ranger = function (q) { const l = questions(q); return q.ordre ? l : l.reverse(); };
    return {
      tirer: function (alea) { return Object.assign({ ordre: alea.entier(0, 1) }, tirer(alea)); },
      texte: function (q) { return [enonce(q)].concat(ranger(q).map(function (x, i) { return x[0] + ' {r' + (i + 1) + '} ' + x[3]; })); },
      reponses: function (q) { const l = ranger(q); return { r1: [l[0][1], l[0][2]], r2: [l[1][1], l[1][2]] }; },
      tableau: function (q) { return { lignes: lignes(u), colonnes: colonnes(q), cherche: cherche }; },
      dire: function (q) { return [UNIFORME].concat(ranger(q).map(function (x) { return x[4]; })); }
    };
  };
  // Vitesse connue (v par heure) : distance pour t min, et durée pour la distance parcourue en s min.
  const connue = function (tirer, enonce, u) {
    return deux(tirer, enonce, u, function (q) {
      const x = parcours(q.v, q.t), y = parcours(q.v, q.s);
      return [['Quelle distance parcourt-il en ' + duree(q.t) + ' ?', x, 'Distance', u, 'Distance' + (q.t > 60 ? ' : ' + duree(q.t) + ' = ' + q.t + ' min. ' : ' : ') + quatre(q.v, q.t, 60) + ', donc ' + T(x) + ' ' + u + '.'],
        ['Combien de temps lui faut-il pour parcourir ' + T(y) + ' ' + u + ' ?', q.s, 'Durée', 'min', 'Durée : ' + quatre(y, 60, q.v) + ', donc ' + q.s + ' min.']];
    }, function (q) { return [[q.v, 60], [parcours(q.v, q.t), q.t], [parcours(q.v, q.s), q.s]]; }, ['a2', 'b3']);
  };
  // Deux réponses : un nombre, puis une heure à calculer (h et min).
  const horaire = function (tirer, texte, reponses, colonnes, cherche, dire) {
    return {
      tirer: tirer, texte: texte, dire: function (q) { return [UNIFORME].concat(dire(q)); },
      reponses: function (q) { const r = reponses(q); return { r: r[0], h: [Math.floor(r[1] / 60), 'Heure'], m: [r[1] % 60, 'Minutes'] }; },
      tableau: function (q) { return { lignes: lignes('km'), colonnes: colonnes(q), cherche: cherche }; }
    };
  };

  const PROBLEMES = [
    deux(function (alea) { return { v: 6 * alea.entier(3, 7), t: alea.un([2, 3, 4, 5, 6, 10, 12]), k: alea.entier(3, 8) }; }, // seconde distance : k demi-circuits
      function (q) { return 'Un cycliste parcourt, à vitesse constante, un circuit de ' + T(parcours(q.v, q.t)) + ' km en ' + q.t + ' min.'; }, 'km', function (q) {
        const x = parcours(q.v, q.t), y = d(5 * q.k, 1).fois(x), s = d(5 * q.k * q.t, 1);
        return [['Quelle distance parcourt-il en une heure ?', q.v, 'Distance en une heure', 'km', 'En 60 min : ' + quatre(x, 60, q.t) + ', donc ' + q.v + ' km.'],
          ['Combien de temps lui faut-il pour parcourir ' + T(y) + ' km ?', s, 'Durée', 'min', 'Pour ' + T(y) + ' km : ' + quatre(y, q.t, x) + ', donc ' + T(s) + ' min.']];
      }, function (q) { return [[parcours(q.v, q.t), q.t], [q.v, 60], [d(5 * q.k, 1).fois(parcours(q.v, q.t)), d(5 * q.k * q.t, 1)]]; }, ['a2', 'b3']),
    connue(function (alea) { const M = [12, 24, 30, 48]; return jusqua(function () { return { v: d(5 * alea.entier(8, 12), 1), t: 60 * alea.entier(1, 3) + alea.un(M), s: 60 * alea.entier(2, 6) + alea.un(M) }; }, function (q) { return q.t !== q.s; }); },
      function (q) { return 'Un randonneur marche à la vitesse constante de ' + T(q.v) + ' km par heure.'; }, 'km'),
    connue(function (alea) { return { v: d(5 * alea.entier(8, 10), 1), t: 3 * alea.entier(4, 16), s: 6 * alea.entier(11, 19) }; },
      function (q) { return 'Un escargot avance d’un mouvement uniforme. Il parcourt ' + T(q.v) + ' m par heure.'; }, 'm'),
    horaire(function (alea) { // de : départ, en minutes depuis minuit
      const q = { v: 10 * alea.entier(8, 12), t: 15 * jusqua(function () { return alea.entier(5, 10); }, function (n) { return n % 4 !== 0; }) };
      q.de = jusqua(function () { return 60 * alea.entier(7, 15) + 15 * alea.entier(1, 3); }, function (n) { return (n + q.t) % 60 !== 0; });
      return q;
    }, function (q) { return ['Un automobiliste roule à vitesse constante. Parti à ' + heure(q.de) + ', il s’arrête pour se reposer après avoir parcouru ' + T(parcours(q.v, q.t)) + ' km en ' + duree(q.t) + '.', 'Quelle distance a-t-il parcourue en une heure ? {r} km', 'À quelle heure s’est-il arrêté ? {h} h {m} min']; },
    function (q) { return [[q.v, 'Distance en une heure'], q.de + q.t]; }, function (q) { return [[parcours(q.v, q.t), q.t], [q.v, 60]]; }, ['a2'],
    function (q) { return ['Distance en une heure : ' + duree(q.t) + ' = ' + q.t + ' min. ' + quatre(parcours(q.v, q.t), 60, q.t) + ', donc ' + q.v + ' km.', 'Heure de l’arrêt : on ajoute ' + duree(q.t) + ' à ' + heure(q.de) + '. On obtient ' + heure(q.de + q.t) + '.']; }),
    horaire(function (alea) {
      return jusqua(function () { return { v: 15 * alea.entier(10, 14), t: 4 * alea.entier(20, 50), de: 60 * alea.entier(7, 15) + alea.entier(10, 59) }; }, function (q) { return (q.de + q.t) % 60 > 10; });
    }, function (q) { return ['Un train a parcouru ' + T(parcours(q.v, q.t)) + ' km à la vitesse constante de ' + q.v + ' km par heure. Il est arrivé à ' + heure(q.de + q.t) + '.', 'Quelle a été la durée du trajet ? {r} min', 'À quelle heure est-il parti ? {h} h {m} min']; },
    function (q) { return [[q.t, 'Durée du trajet'], q.de]; }, function (q) { return [[q.v, 60], [parcours(q.v, q.t), q.t]]; }, ['b2'],
    function (q) { return ['Durée du trajet : ' + quatre(parcours(q.v, q.t), 60, q.v) + ', donc ' + q.t + ' min' + (q.t % 60 && q.t > 60 ? ', c’est-à-dire ' + duree(q.t) : q.t > 60 ? ', c’est-à-dire ' + q.t / 60 + ' h' : '') + '.', 'Heure de départ : on enlève ' + duree(q.t) + ' à ' + heure(q.de + q.t) + '. On obtient ' + heure(q.de) + '.']; })
  ];

  const exo = {
    id: '5N5s4ex8',
    titre: 'Utiliser le mouvement uniforme (bis)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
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
      zone.append(p('Quand un mouvement est uniforme, la distance parcourue est proportionnelle à la durée. « 40 km par heure » veut dire : 40 km en 60 min.'), p('Exemple : un bateau avance à 40 km par heure. Quelle distance parcourt-il en 1 h 30 min ? Combien de temps lui faut-il pour 10 km ?'),
        MEP.grandeurs.montrer([['Distance (km)', '40', '?', '10'], ['Durée (min)', '60', '90', '?']]),
        liste(['1 h 30 min = 60 min + 30 min = 90 min.', 'Distance : 40 × 90 ÷ 60 = 60, donc 60 km.', 'Durée : 60 × 10 ÷ 40 = 15, donc 15 min.']), p('Pour trouver une heure d’arrivée, ajoute la durée à l’heure de départ. Exemple : 9 h 50 + 35 min. De 9 h 50 à 10 h, il y a 10 min ; il reste 25 min : 10 h 25.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
