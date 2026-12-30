/*
 * 3N6s3ex2.js — « Croisements »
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
  const heures = function (min) { return T(MEP.nb(min).divise(60)); };
  const hm = function (min) { return MEP.n6.hm(60 * min); };
  const HEURE = { formes: [['h', 'min']], heure: true };

  // Truc roule t min avant le croisement, à v1 km/h ; Bidule part r min après lui et roule à v2 = 0,8 × v1 km/h.
  const n1 = function (q) { return q.v1 * q.t / 60; };
  const n2 = function (q) { return q.v2 * (q.t - q.r) / 60; };
  const k = function (q) { return n1(q) + n2(q); };
  const enonce = function (q) {
    return ['Monsieur Truc part de la ville A à ' + hm(q.depart) + ' et se dirige vers la ville B à la vitesse moyenne de ' + q.v1 + ' km/h.', 'Monsieur Bidule part de la ville B à ' + hm(q.depart + q.r) + ' et se dirige vers la ville A, par la même route, à la vitesse moyenne de ' + q.v2 + ' km/h.', 'Les deux villes sont distantes de ' + k(q) + ' km.'];
  };
  // Trains : vitesses en m/s, w1 et w2 ; croisement : 1,8 × c secondes ; longueurs en mètres ; tunnel traversé en ts secondes.
  const kmh = function (w) { return 18 * w / 5; };
  const total = function (q) { return 9 * q.c * (q.w1 + q.w2) / 5; };
  const roule = function (q) { return q.w1 * q.ts; };

  const PROBLEMES = [
    {
      tirer: function (alea, partie) { return partie.serie.villes; },
      texte: function (q) { return enonce(q).concat('À quelle heure se croisent-ils ?', 'Réponse : {reponse}'); },
      reponses: function (q) { return { reponse: [60 * (q.depart + q.t), 'Heure du croisement', 'duree', HEURE] }; },
      dire: function (q) {
        const e = q.v1 * q.r / 60, s = q.t - q.r;
        return ['Monsieur Truc roule seul pendant ' + hm(q.r) + ', soit ' + q.r + ' min. Il parcourt ' + q.r + ' × ' + q.v1 + ' ÷ 60 = ' + e + ', soit ' + e + ' km.', 'Au départ de Monsieur Bidule, la distance qui les sépare est donc ' + k(q) + ' − ' + e + ' = ' + (k(q) - e) + ', soit ' + (k(q) - e) + ' km.',
          'Ils se croisent au bout de ' + (k(q) - e) + ' ÷ (' + q.v1 + ' + ' + q.v2 + ') = ' + s / 60 + ', soit ' + hm(s) + ' plus tard.', hm(q.depart + q.r) + ' + ' + hm(s) + ' = ' + hm(q.depart + q.t) + '. Ils se croisent à ' + hm(q.depart + q.t) + '.'];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.villes; },
      texte: function (q) { return enonce(q).concat('On a trouvé qu’ils se croisent à ' + hm(q.depart + q.t) + '. À ce moment-là, à quelle distance de sa ville de départ se trouve chacun ?', 'Monsieur Truc : {truc} km', 'Monsieur Bidule : {bidule} km'); },
      reponses: function (q) { return { truc: [n1(q), 'Distance pour Monsieur Truc, en kilomètres'], bidule: [n2(q), 'Distance pour Monsieur Bidule, en kilomètres'] }; },
      dire: function (q) {
        const un = function (nom, t, v, n) { return nom + ' a roulé pendant ' + hm(t) + ', soit ' + t + ' min, à ' + v + ' km/h : ' + t + ' × ' + v + ' ÷ 60 = ' + n + '. Il a parcouru ' + n + ' km.'; };
        return [un('Monsieur Truc', q.t, q.v1, n1(q)), un('Monsieur Bidule', q.t - q.r, q.v2, n2(q)), 'Vérification : ' + n1(q) + ' + ' + n2(q) + ' = ' + k(q) + '.'];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.villes; },
      texte: function (q) { return enonce(q).concat('On a trouvé qu’au moment de leur croisement, Monsieur Truc avait parcouru ' + n1(q) + ' km et Monsieur Bidule ' + n2(q) + ' km.', 'Après leur croisement, combien de temps mettront-ils chacun pour finir le parcours ?', 'Monsieur Truc : {truc} min', 'Monsieur Bidule : {bidule} min'); },
      reponses: function (q) { return { truc: [4 * (q.t - q.r) / 5, 'Durée pour Monsieur Truc, en minutes'], bidule: [5 * q.t / 4, 'Durée pour Monsieur Bidule, en minutes'] }; },
      dire: function (q) {
        const un = function (nom, n, v, t) { const r = k(q) - n; return 'Il reste à ' + nom + ' ' + k(q) + ' − ' + n + ' = ' + r + ', soit ' + r + ' km, à ' + v + ' km/h : ' + r + ' × 60 ÷ ' + v + ' = ' + t + '. Il mettra ' + t + ' min.'; };
        return [un('Monsieur Truc', n1(q), q.v1, 4 * (q.t - q.r) / 5), un('Monsieur Bidule', n2(q), q.v2, 5 * q.t / 4)];
      }
    },
    {
      tirer: function (alea, partie) { return partie.serie.trains; },
      texte: function (q) { return ['Deux trains se croisent : l’un mesure ' + q.l1 + ' m de long, l’autre ' + (total(q) - q.l1) + ' m.', 'Le premier roule à ' + kmh(q.w1) + ' km/h, l’autre à ' + kmh(q.w2) + ' km/h.', 'Combien de temps dure leur croisement, du moment où les avants se rencontrent à celui où les arrières se quittent ?', 'Réponse : {reponse} s']; },
      reponses: function (q) { return { reponse: [d(18 * q.c, 1)] }; },
      dire: function (q) {
        const l = total(q), v = kmh(q.w1) + kmh(q.w2), h = T(d(5 * q.c, 4));
        return ['Quand les avants se rencontrent, les arrières sont distants de ' + q.l1 + ' + ' + (l - q.l1) + ' = ' + T(l) + ', soit ' + T(l) + ' m = ' + T(d(l, 3)) + ' km.', 'Les arrières se rapprochent à la vitesse de ' + kmh(q.w1) + ' + ' + kmh(q.w2) + ' = ' + v + ', soit ' + v + ' km/h.',
          T(d(l, 3)) + ' ÷ ' + v + ' = ' + h + ' : le croisement dure ' + h + ' h.', h + ' × 3 600 = ' + T(d(18 * q.c, 1)) + ', soit ' + T(d(18 * q.c, 1)) + ' s.'];
      }
    },
    {
      tirer: function (alea, partie) { return MEP.fractions.jusqua(function () { return Object.assign({ ts: 60 * alea.entier(1, 3) + 10 * alea.entier(1, 5) }, partie.serie.trains); }, function (q) { const t = roule(q) - q.l1; return t > 1000 && t < 7000; }); },
      texte: function (q) { return ['Un train de ' + q.l1 + ' m de long, qui roule à ' + kmh(q.w1) + ' km/h, pénètre dans un tunnel. Il en est complètement ressorti au bout de ' + MEP.n6.hm(q.ts) + '.', 'Quelle est la longueur du tunnel ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [d(roule(q) - q.l1, 3)] }; },
      dire: function (q) {
        const D = T(d(roule(q), 3)), L = T(d(q.l1, 3)), v = kmh(q.w1), t = T(d(roule(q) - q.l1, 3));
        return [MEP.n6.hm(q.ts) + ' = ' + q.ts + ' s, et ' + q.l1 + ' m = ' + L + ' km.', 'À la vitesse de ' + v + ' km/h, on parcourt ' + v + ' km en 3 600 s. En ' + q.ts + ' s : ' + v + ' × ' + q.ts + ' ÷ 3 600 = ' + D + ', soit ' + D + ' km.',
          'L’avant du train a parcouru la longueur du tunnel, puis celle du train : ' + D + ' − ' + L + ' = ' + t + '. Le tunnel mesure ' + t + ' km.'];
      }
    }
  ];

  const exo = {
    id: '3N6s3ex2',
    titre: 'Croisements',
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
        // toutes les distances sont entières, et les durées de la question 3 tombent juste en minutes
        villes: j(function () { const v = alea.entier(14, 20); return { v1: 5 * v, v2: 4 * v, r: 12 * alea.entier(6, 9), t: 24 * alea.entier(4, 12), depart: 600 + 10 * alea.entier(1, 5) }; }, function (q) { return q.t > q.r && (q.t - q.r) % 60 === 0 && (q.depart + q.r) % 60 > 10 && k(q) > 100; }),
        trains: j(function () { return { w1: 5 * alea.entier(6, 14), w2: 5 * alea.entier(6, 14), c: alea.entier(1, 15), l1: 50 * alea.entier(10, 19) }; }, function (q) { const l = total(q) - q.l1; return q.w1 !== q.w2 && l > 200 && l < 1000; })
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
      const p = MEP.n6.p, liste = MEP.n6.liste, S = MEP.schemas3N6;
      zone.append(p('Questions 1 à 3. Deux voitures roulent l’une vers l’autre :'), S.villes(), liste(['Si elles partent en même temps, elles se croisent au bout de k ÷ (v₁ + v₂) heures.', 'Si l’une part plus tôt, on cherche d’abord la distance qui les sépare quand l’autre démarre.',
        'Exemple : 580 km. L’une part à 8 h, à 90 km/h ; l’autre à 9 h 20 min, à 70 km/h. À 9 h 20 min, la première a parcouru 80 × 90 ÷ 60 = 120, soit 120 km : il reste 460 km. 460 ÷ (90 + 70) = 2,875, et 2,875 h = 2 h 52 min 30 s.', 'Durée pour finir 300 km à 90 km/h : 300 × 60 ÷ 90 = 200, soit 200 min.']),
        p('Question 4. Le croisement finit quand l’arrière A du premier train rencontre l’arrière B du second :'), S.trains(), p('On calcule donc (L₁ + L₂) ÷ (v₁ + v₂). Exemple : 800 m et 600 m, 80 km/h et 120 km/h. 1,4 ÷ 200 = 0,007 h, et 0,007 × 3 600 = 25,2 s.'),
        p('Question 5. Le train est ressorti quand son avant a parcouru la longueur du tunnel, puis celle du train :'), S.tunnel(), p('Exemple : un train de 900 m, à 100 km/h, met 1 min 30 s. 100 × 90 ÷ 3 600 = 2,5 km, et 2,5 − 0,9 = 1,6. Le tunnel mesure 1,6 km.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
