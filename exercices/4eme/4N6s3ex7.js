/*
 * 4N6s3ex7.js — « Conversions, comparaisons »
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
  const UNITES = [['kmh', 'km/h'], ['ms', 'm/s']];
  // Vitesse n, en m/min ou en km/h, dans l'unité choisie
  const cheval = function (q, u) { return u === 'ms' ? MEP.nb(q.c).divise(60) : MEP.nb(q.c).fois(60).divise(1000); };
  const velo = function (q, u) { return u === 'ms' ? MEP.nb(1000 * q.y).divise(3600) : MEP.nb(q.y); };
  const rapide = function (q) { return cheval(q, 'kmh').compare(q.y) > 0 ? 'cheval' : 'cycliste'; };

  const PROBLEMES = [
    {
      tirer: function (alea) { return { v: 9 * alea.entier(7, 10) }; },
      texte: function (q) { return ['Un automobiliste roule à la vitesse moyenne de ' + q.v + ' km/h.', 'a) Quelle distance, en m, parcourt-il en 1 h ? {un} m', 'b) Quelle distance, en m, parcourt-il en 1 min ? {deux} m', 'c) Quelle distance, en m, parcourt-il en 1 s ? {trois} m']; },
      reponses: function (q) { return { un: [1000 * q.v, 'Distance en une heure'], deux: [MEP.nb(1000 * q.v).divise(60), 'Distance en une minute'], trois: [MEP.nb(1000 * q.v).divise(3600), 'Distance en une seconde'] }; },
      dire: function (q) { const h = T(1000 * q.v), m = T(MEP.nb(1000 * q.v).divise(60)), s = T(MEP.nb(1000 * q.v).divise(3600)); return ['a) ' + q.v + ' × 1 000 = ' + h + ' : en 1 h, il parcourt ' + h + ' m.', 'b) ' + h + ' ÷ 60 = ' + m + ' : en 1 min, il parcourt ' + m + ' m.', 'c) ' + m + ' ÷ 60 = ' + s + ' : en 1 s, il parcourt ' + s + ' m.', 'Conclusion : ' + q.v + ' km/h = ' + s + ' m/s.']; }
    },
    {
      tirer: function (alea, partie) { return { v: partie.serie.cycliste }; },
      texte: function (q) { return ['Un cycliste roule à la vitesse moyenne de ' + q.v + ' m/s.', 'a) Quelle distance, en m, parcourt-il en 1 min ? {un} m', 'b) Quelle distance, en m, parcourt-il en 1 h ? {deux} m', 'c) Quelle distance, en km, parcourt-il en 1 h ? {trois} km']; },
      reponses: function (q) { return { un: [60 * q.v, 'Distance en une minute'], deux: [3600 * q.v, 'Distance en une heure, en mètres'], trois: [d(36 * q.v, 1), 'Distance en une heure, en kilomètres'] }; },
      dire: function (q) { const h = T(3600 * q.v), k = T(d(36 * q.v, 1)); return ['a) ' + q.v + ' × 60 = ' + 60 * q.v + ' : en 1 min, il parcourt ' + 60 * q.v + ' m.', 'b) ' + 60 * q.v + ' × 60 = ' + h + ' : en 1 h, il parcourt ' + h + ' m.', 'c) ' + h + ' ÷ 1 000 = ' + k + ' : en 1 h, il parcourt ' + k + ' km.', 'Conclusion : ' + q.v + ' m/s = ' + k + ' km/h.']; }
    },
    {
      tirer: function (alea, partie) { return { v: partie.serie.lievre }; },
      texte: function (q) { return ['La vitesse de course d’un lièvre est ' + q.v + ' m/s.', 'Exprime cette vitesse en km/h.', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [d(36 * q.v, 1)] }; },
      dire: function (q) { const k = T(d(36 * q.v, 1)); return ['Le lièvre parcourt ' + q.v + ' m par seconde. En une heure, c’est-à-dire en 3 600 s, il parcourt ' + q.v + ' × 3 600 = ' + T(3600 * q.v) + ' m, soit ' + k + ' km.', 'Sa vitesse est ' + k + ' km/h.']; }
    },
    {
      tirer: function (alea) { return { v: 9 * alea.entier(4, 6) }; },
      texte: function (q) { return ['Pour rattraper un lièvre, un chien court à la vitesse moyenne de ' + q.v + ' km/h.', 'Exprime cette vitesse en m/s.', 'Réponse : {reponse} m/s']; },
      reponses: function (q) { return { reponse: [MEP.nb(1000 * q.v).divise(3600)] }; },
      dire: function (q) { const s = T(MEP.nb(1000 * q.v).divise(3600)); return ['Le chien parcourt ' + q.v + ' km par heure, c’est-à-dire ' + T(1000 * q.v) + ' m en 3 600 s. En une seconde, il parcourt ' + T(1000 * q.v) + ' ÷ 3 600 = ' + s + ' m.', 'Sa vitesse est ' + s + ' m/s.']; }
    },
    { // c : vitesse du cheval, en m/min ; y : vitesse du cycliste, en km/h ; jamais la même vitesse
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return { c: 30 * alea.entier(20, 27), y: 9 * alea.entier(4, 6) }; }, function (t) { return 60 * t.c !== 1000 * t.y; }); },
      texte: function (q) { return ['Un cheval au galop parcourt ' + q.c + ' m/min. Yann, à vélo dans une descente, roule à la vitesse de ' + q.y + ' km/h.', 'Pour comparer les deux vitesses, choisis la même unité.', 'Vitesse du cheval : {a} {ua}', 'Vitesse du cycliste : {b} {ub}', 'Conclusion : le plus rapide est {qui}.']; },
      reponses: function (q) { return { a: [cheval(q, 'kmh'), 'Vitesse du cheval'], ua: ['kmh', 'Unité de la vitesse du cheval', 'choix', UNITES], b: [velo(q, 'kmh'), 'Vitesse du cycliste'], ub: ['kmh', 'Unité de la vitesse du cycliste', 'choix', UNITES], qui: [rapide(q), 'Le plus rapide', 'choix', [['cheval', 'le cheval'], ['cycliste', 'le cycliste']]] }; },
      libre: true,
      manque: function (noms) { const a = function (n) { return noms.indexOf(n) >= 0; }; return !a('a') || !a('b') ? 'incomplet' : !a('ua') || !a('ub') ? 'unites' : 'phrase'; },
      juger: function (q, r) {
        if (r.ua !== r.ub) return 'differentes';
        const f = (MEP.lireNombre(r.a).valeur.egale(cheval(q, r.ua)) ? 0 : 1) + (MEP.lireNombre(r.b).valeur.egale(velo(q, r.ub)) ? 0 : 1);
        const c = r.qui !== rapide(q);
        return f ? 'e' + (f + (c ? 1 : 0)) : c ? 'conclusion' : 'juste';
      },
      exemples: function (q) {
        const s = function (u, o) { return Object.assign({ a: MEP.saisi(cheval(q, u)), ua: u, b: MEP.saisi(velo(q, u)), ub: u, qui: rapide(q) }, o); }, autre = rapide(q) === 'cheval' ? 'cycliste' : 'cheval';
        return [[s('ms'), 'juste'], [s('kmh', { ub: 'ms' }), 'differentes'], [s('ms', { ua: '' }), 'unites'], [s('kmh', { qui: '' }), 'phrase'], [s('kmh', { a: '' }), 'incomplet'], [s('ms', { qui: autre }), 'conclusion'], [s('kmh', { a: '99' }), 'e1'], [s('kmh', { a: '99', qui: autre }), 'e2'], [s('kmh', { a: '99', b: '98', qui: autre }), 'e3'], [s('kmh', { a: '99', b: '98' }), 'e2'], [s('ms', { a: '012' }), 'zeros'], [s('ms', { a: '1234' }), 'ecriture']];
      },
      dire: function (q) {
        const v = function (f, u) { return T(f(q, u)); };
        return ['En km/h : le cheval parcourt ' + q.c + ' × 60 = ' + T(60 * q.c) + ' m en une heure, soit ' + v(cheval, 'kmh') + ' km. Sa vitesse est ' + v(cheval, 'kmh') + ' km/h, et celle du cycliste ' + q.y + ' km/h.',
          'Ou bien, en m/s : ' + q.c + ' ÷ 60 = ' + v(cheval, 'ms') + ' et ' + T(1000 * q.y) + ' ÷ 3 600 = ' + v(velo, 'ms') + '. Le cheval va à ' + v(cheval, 'ms') + ' m/s et le cycliste à ' + v(velo, 'ms') + ' m/s.', 'Le plus rapide est le ' + rapide(q) + '.'];
      }
    }
  ];

  const exo = {
    id: '4N6s3ex7',
    titre: 'Conversions, comparaisons',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', unites: 'N’oublie pas les unités !', differentes: 'Il faut choisir la même unité pour les deux vitesses !', phrase: 'Complète la dernière phrase !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', conclusion: 'Ta conclusion est fausse !' },
    liste: PROBLEMES,
    // jamais la même vitesse aux questions 2 et 3 : la réponse serait déjà connue
    preparer: function (alea) { return MEP.fractions.jusqua(function () { return { cycliste: alea.entier(5, 11), lievre: alea.entier(7, 12) }; }, function (s) { return s.cycliste !== s.lievre; }); },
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
      zone.append(p('Une vitesse indique la distance parcourue pendant une unité de temps. Pour changer d’unité, on convertit la distance et la durée : 1 km = 1 000 m et 1 h = 60 min = 3 600 s.'),
        p('Exemple 1 : 18 km/h en m/s.'), liste(['En 1 h, on parcourt 18 km, soit 18 000 m.', 'En 1 min, 60 fois moins : 18 000 ÷ 60 = 300 m.', 'En 1 s, encore 60 fois moins : 300 ÷ 60 = 5 m. Donc 18 km/h = 5 m/s.']),
        p('Exemple 2 : 20 m/s en km/h.'), liste(['En 1 h, c’est-à-dire en 3 600 s, on parcourt 20 × 3 600 = 72 000 m.', '72 000 m = 72 km. Donc 20 m/s = 72 km/h.']), p('Pour comparer deux vitesses, on les écrit avec la même unité.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
