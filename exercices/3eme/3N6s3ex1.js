/*
 * 3N6s3ex1.js — « Problèmes complexes »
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
  const hm = function (min) { return MEP.n6.hm(60 * min); };
  const HEURE = { formes: [['h', 'min']], heure: true };

  // Vélo : montée à 2k km/h, descente à 3k km/h, distance 0,4 × k × b km. Montée : 12b min, descente : 8b min, moyenne : 2,4k km/h.
  const D = function (q) { return d(4 * q.k * q.b, 1); };
  // Guépard et gazelle : m dixièmes ; écart 0,1 × m × (v1 − v2) mètres, durée 0,36 × m secondes.
  const ecart = function (q) { return d(q.m * (q.v1 - q.v2), 1); };
  const course = function (q) { return d(36 * q.m, 2); };

  const PROBLEMES = [
    {
      tirer: function (alea, partie) { return partie.serie.velo; },
      texte: function (q) { return ['Un cycliste effectue une ascension longue de ' + T(D(q)) + ' km à la vitesse moyenne de ' + 2 * q.k + ' km/h. Arrivé au sommet, il redescend aussitôt par la même route, à la vitesse moyenne de ' + 3 * q.k + ' km/h.', 'Calcule la durée de l’ascension : {montee} min', 'Calcule la durée de la descente : {descente} min']; },
      reponses: function (q) { return { montee: [12 * q.b, 'Durée de l’ascension, en minutes'], descente: [8 * q.b, 'Durée de la descente, en minutes'] }; },
      dire: function (q) {
        const un = function (v, t, nom) { return 'À la vitesse de ' + v + ' km/h, on parcourt ' + v + ' km en 60 min. ' + nom + ' : ' + T(D(q)) + ' × 60 ÷ ' + v + ' = ' + t + ', soit ' + t + ' min.'; };
        return [un(2 * q.k, 12 * q.b, 'Durée de l’ascension'), un(3 * q.k, 8 * q.b, 'Durée de la descente')];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.velo; },
      texte: function (q) { return ['On rappelle que l’ascension mesure ' + T(D(q)) + ' km et que le cycliste l’a faite en ' + 12 * q.b + ' min. Il est redescendu aussitôt par la même route, en ' + 8 * q.b + ' min.', 'Calcule la vitesse moyenne du cycliste pour l’ensemble du trajet aller-retour : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [d(24 * q.k, 1)] }; },
      dire: function (q) {
        const L = D(q).fois(2), t = 20 * q.b;
        return ['Longueur totale : 2 × ' + T(D(q)) + ' = ' + T(L) + ', soit ' + T(L) + ' km.', 'Durée totale : ' + 12 * q.b + ' + ' + 8 * q.b + ' = ' + t + ', soit ' + t + ' min' + (t === 60 ? ', c’est-à-dire 1 h.' : '.'),
          (t === 60 ? '' : T(L) + ' × 60 ÷ ' + t + ' = ' + T(d(24 * q.k, 1)) + '. ') + 'La vitesse moyenne est ' + T(d(24 * q.k, 1)) + ' km/h.', 'Attention : ce n’est pas la moyenne des deux vitesses, car les deux durées sont différentes.'];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.fauve; },
      texte: function (q) { return ['Un guépard, qui court à ' + q.v1 + ' km/h, poursuit une gazelle, qui court à ' + q.v2 + ' km/h. Au départ, ils sont séparés de ' + T(ecart(q)) + ' m.', 'Combien de temps mettra le guépard pour rattraper la gazelle ?', 'Réponse : {reponse} s']; },
      reponses: function (q) { return { reponse: [course(q)] }; },
      dire: function (q) {
        const v = q.v1 - q.v2, e = T(ecart(q));
        return ['Chaque heure, le guépard gagne ' + q.v1 + ' − ' + q.v2 + ' = ' + v + ', soit ' + v + ' km sur la gazelle. On cherche donc la durée pour parcourir ' + e + ' m à la vitesse de ' + v + ' km/h.',
          'À la vitesse de ' + v + ' km/h, on parcourt ' + T(1000 * v) + ' m en 3 600 s.', 'Avec les produits en croix : ' + e + ' × 3 600 ÷ ' + T(1000 * v) + ' = ' + T(course(q)) + '. Il mettra ' + T(course(q)) + ' s.'];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.fauve; },
      texte: function (q) { return ['On rappelle que le guépard court à ' + q.v1 + ' km/h, que la gazelle court à ' + q.v2 + ' km/h et que le guépard a rattrapé la gazelle en ' + T(course(q)) + ' s.', 'Quelle est la distance parcourue par chacun des deux animaux ?', 'Le guépard : {guepard} m', 'La gazelle : {gazelle} m']; },
      reponses: function (q) { return { guepard: [d(q.m * q.v1, 1), 'Distance parcourue par le guépard, en mètres'], gazelle: [d(q.m * q.v2, 1), 'Distance parcourue par la gazelle, en mètres'] }; },
      dire: function (q) {
        const un = function (nom, v) { return nom + ' : à la vitesse de ' + v + ' km/h, on parcourt ' + T(1000 * v) + ' m en 3 600 s. ' + T(course(q)) + ' × ' + T(1000 * v) + ' ÷ 3 600 = ' + T(d(q.m * v, 1)) + ', soit ' + T(d(q.m * v, 1)) + ' m.'; };
        return [un('Le guépard', q.v1), un('La gazelle', q.v2), 'Vérification : la différence des deux distances est l’écart du départ, ' + T(ecart(q)) + ' m.'];
      }
    },
    {
      tirer: function (alea) {
        let q;
        do q = { v1: 5 * alea.entier(14, 20), v2: 5 * alea.entier(12, 18), t: 12 * alea.entier(7, 24), depart: 600 + 10 * alea.entier(1, 5) }; while (q.t % 60 === 0 || (q.depart + q.t) % 60 <= 10);
        return q;
      },
      texte: function (q) { return ['Monsieur Truc part de la ville A à ' + hm(q.depart) + ' et se dirige vers la ville B à la vitesse moyenne de ' + q.v1 + ' km/h.', 'Monsieur Bidule part de la ville B à la même heure et se dirige vers la ville A, par la même route, à la vitesse moyenne de ' + q.v2 + ' km/h.', 'Les deux villes sont distantes de ' + (q.v1 + q.v2) * q.t / 60 + ' km. À quelle heure se croisent-ils ?', 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: [60 * (q.depart + q.t), 'Heure du croisement', 'duree', HEURE] }; },
      dire: function (q) {
        const v = q.v1 + q.v2, k = v * q.t / 60, t = T(MEP.nb(q.t).divise(60)), h = Math.floor(q.t / 60), r = T(MEP.nb(q.t % 60).divise(60));
        return ['Au moment du croisement, ils ont roulé pendant la même durée t, en heures, et la somme des distances parcourues est ' + k + ' km.',
          q.v1 + ' × t + ' + q.v2 + ' × t = ' + k + ', donc ' + v + ' × t = ' + k + ' et t = ' + k + ' ÷ ' + v + ' = ' + t + '.',
          'Or ' + t + ' h = ' + h + ' h + ' + r + ' × 60 min = ' + hm(q.t) + '.', hm(q.depart) + ' + ' + hm(q.t) + ' = ' + hm(q.depart + q.t) + '. Ils se croisent à ' + hm(q.depart + q.t) + '.'];
      }
    }
  ];

  const exo = {
    id: '3N6s3ex1',
    titre: 'Problèmes complexes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'deroulement', 'figures', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes', 'exercices/communs/3N6s3grandeurs'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', soixante: 'Ta réponse est mal écrite : 60 min font 1 h !', e1: 'Une réponse est fausse !', e2: 'Deux réponses sont fausses !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      const j = MEP.fractions.jusqua;
      return {
        velo: j(function () { return { k: alea.entier(10, 19), b: alea.entier(2, 4) }; }, function (q) { return 2 * q.k !== 12 * q.b && 3 * q.k !== 12 * q.b && 3 * q.k !== 8 * q.b; }),
        fauve: { v1: alea.entier(95, 119), v2: alea.entier(75, 89), m: 15 + 5 * alea.entier(0, 7) }
      };
    },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste, t = MEP.n6.tableau;
      zone.append(p('Questions 1 et 2. Rouler à 45 km/h, c’est parcourir 45 km en 60 min. Pour parcourir 18 km :'), t(['Durée (min)', 'Distance (km)'], [['60', '45'], ['?', '18']]), p('60 × 18 ÷ 45 = 24, donc la durée est 24 min.'),
        p('Pour une vitesse moyenne sur plusieurs trajets, on calcule la distance totale et la durée totale. Exemple : 27 km en 48 min, puis 18 km en 52 min, font 45 km en 100 min. 45 × 60 ÷ 100 = 27, donc la vitesse moyenne est 27 km/h.'),
        p('Questions 3 et 4. Un chien court à 40 km/h derrière un chat qui court à 30 km/h, 20 m devant lui.'), liste(['Le chien rattrape 40 − 30 = 10, soit 10 km (10 000 m) en 1 h (3 600 s).', '20 × 3 600 ÷ 10 000 = 7,2, donc il rattrape le chat en 7,2 s.', 'En 7,2 s, à 40 km/h, il parcourt 7,2 × 40 000 ÷ 3 600 = 80, soit 80 m.']),
        p('Question 5. Deux voitures partent en même temps, l’une vers l’autre :'), MEP.schemas3N6.villes(), liste(['Chaque heure, la distance entre elles diminue de v₁ + v₂. Elles se croisent au bout de k ÷ (v₁ + v₂) heures.', 'Exemple : 420 km, 110 km/h et 90 km/h. 420 ÷ 200 = 2,1, donc 2,1 h, soit 2 h 06 min.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
