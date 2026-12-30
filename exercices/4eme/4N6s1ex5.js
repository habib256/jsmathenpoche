/*
 * 4N6s1ex5.js — « Durées, horaires »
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
  const H = 3600, M = 60; // tout est compté en secondes
  const HEURE = { formes: [['h', 'min'], ['h']], heure: true }, DUREE = { formes: [['h', 'min'], ['h'], ['min']] };
  const jusqua = function (tirage, condition) { return MEP.fractions.jusqua(tirage, condition); };
  // t : durée ; de : heure de départ. Minutes : multiples de 5, ou moins de minutes dans la durée que dans l'heure de départ.
  const simple = function (alea, h, dh) { const m = jusqua(function () { const a = 5 * alea.entier(1, 9); return [a, a + 5 * alea.entier(1, 9)]; }, function (x) { return x[1] < 60; }); return { de: alea.entier(h[0], h[1]) * H + m[0] * M, t: alea.entier(dh[0], dh[1]) * H + m[1] * M }; };
  const serre = function (alea) { const m = jusqua(function () { const a = 10 * alea.entier(2, 5); return [a, a - alea.entier(5, 25)]; }, function (x) { return x[1] > 0; }); return { de: alea.entier(6, 9) * H + m[0] * M, t: alea.entier(4, 7) * H + m[1] * M }; };
  const partage = function (t) { return { h: t - t % H, m: t % H }; };
  // On compte d'abord les heures entières, puis les minutes.
  const avancer = function (q) { const p = partage(q.t); return ['De ' + hm(q.de) + ' à ' + hm(q.de + p.h) + ', il y a ' + hm(p.h) + '.', 'De ' + hm(q.de + p.h) + ' à ' + hm(q.de + q.t) + ', il y a ' + hm(p.m) + '.', 'La durée est donc ' + hm(q.t) + '.']; };
  const ajouter = function (q) { const p = partage(q.t), a = q.de + p.h, m = a % H / M + p.m / M; return ['On ajoute d’abord les heures : ' + hm(q.de) + ' + ' + hm(p.h) + ' = ' + hm(a) + '.', 'Puis on ajoute les minutes : ' + hm(a) + ' + ' + hm(p.m) + ' = ' + hm(q.de + q.t) + (m >= 60 ? ', car ' + m + ' min = ' + hm(m * M) : '') + '.']; };
  const enlever = function (q) { const p = partage(q.t), a = q.de + q.t - p.h; return ['On enlève d’abord les heures : ' + hm(q.de + q.t) + ' − ' + hm(p.h) + ' = ' + hm(a) + '.', 'Puis on enlève les minutes : ' + hm(a) + ' − ' + hm(p.m) + ' = ' + hm(q.de) + '.', 'On vérifie : ' + hm(q.de) + ' + ' + hm(q.t) + ' = ' + hm(q.de + q.t) + '.']; };
  const probleme = function (tirer, texte, valeur, genre, dire) { return { tirer: tirer, texte: function (q) { return texte(q).concat('Réponse : {reponse}'); }, reponses: function (q) { return { reponse: [valeur(q), 'Ta réponse', 'duree', genre] }; }, dire: dire }; };
  const conversion = function (tirer, texte, suite, dire) { return { tirer: tirer, texte: function (q) { return ['Complète la conversion suivante.', texte(q) + ' = {reponse}' + (suite.unite ? ' ' + suite.unite : '')]; }, reponses: function (q) { return { reponse: suite.unite ? [suite.valeur(q)] : [suite.valeur(q), 'Ta réponse', 'duree', { formes: suite.formes }] }; }, dire: dire }; };
  const duree = function (q) { return q.t; }, depart = function (q) { return q.de; }, secondes = function (q) { return q.h * H + q.m * M + (q.s || 0); };


  const PROBLEMES = [
    probleme(function (alea) { return simple(alea, [7, 17], [2, 4]); }, function (q) { return ['Un train est parti de la gare de Lille à ' + hm(q.de) + ' et est arrivé à la gare de Rennes à ' + hm(q.de + q.t) + '.', 'Quelle a été la durée du trajet ?']; }, duree, DUREE, avancer),
    probleme(serre, function (q) { return ['Simon est parti de chez lui à ' + hm(q.de) + ' et est arrivé sur son lieu de vacances à ' + hm(q.de + q.t) + '.', 'Combien de temps Simon a-t-il mis pour arriver à destination ?']; }, duree, DUREE, avancer),
    probleme(function (alea) { return { de: 9 * H + 15 * M * alea.entier(-1, 1), t: 3 * H + alea.entier(10, 50) * M }; }, function (q) { return ['Mathieu a couru le marathon de Paris en ' + hm(q.t) + '. Le départ a été donné à ' + hm(q.de) + '.', 'À quelle heure a-t-il franchi la ligne d’arrivée ?']; }, function (q) { return q.de + q.t; }, HEURE, ajouter),
    probleme(function (alea) { return simple(alea, [6, 9], [4, 7]); }, function (q) { return ['Luc est arrivé à la gare Montparnasse à ' + hm(q.de + q.t) + '. Le voyage en train a duré ' + hm(q.t) + '.', 'À quelle heure son train est-il parti ?']; }, depart, HEURE, enlever),
    probleme(serre, function (q) { return ['Lucien a pris le car pour se rendre chez son frère à Nantes. Il est arrivé à ' + hm(q.de + q.t) + ' et le voyage en car a duré ' + hm(q.t) + '.', 'À quelle heure est-il parti ?']; }, depart, HEURE, enlever),
    conversion(function (alea) { return { h: alea.entier(5, 10), m: alea.entier(10, 50) }; }, function (q) { return q.h + ' h ' + q.m + ' min'; }, { unite: 'min', valeur: function (q) { return 60 * q.h + q.m; } },
      function (q) { return ['Une heure, c’est 60 min : ' + q.h + ' h ' + q.m + ' min = ' + q.h + ' × 60 min + ' + q.m + ' min = ' + T(60 * q.h + q.m) + ' min.']; }),
    conversion(function (alea) { return { h: alea.entier(2, 5), m: alea.entier(10, 50), s: alea.entier(5, 55) }; }, function (q) { return hm(secondes(q)); }, { unite: 's', valeur: secondes },
      function (q) { return ['Une heure, c’est 3 600 s et une minute, c’est 60 s.', hm(secondes(q)) + ' = ' + q.h + ' × 3 600 s + ' + q.m + ' × 60 s + ' + q.s + ' s = ' + T(secondes(q)) + ' s.']; }),
    conversion(function (alea) { return { j: alea.entier(3, 7), h: alea.entier(5, 23) }; }, function (q) { return q.j + ' jours ' + q.h + ' h'; }, { unite: 'h', valeur: function (q) { return 24 * q.j + q.h; } },
      function (q) { return ['Un jour, c’est 24 h : ' + q.j + ' jours ' + q.h + ' h = ' + q.j + ' × 24 h + ' + q.h + ' h = ' + (24 * q.j + q.h) + ' h.']; }),
    conversion(function (alea) { return { h: alea.entier(8, 20), m: alea.entier(10, 50) }; }, function (q) { return T(60 * q.h + q.m) + ' min'; }, { formes: [['h', 'min'], ['h']], valeur: secondes },
      function (q) { const n = 60 * q.h + q.m; return ['On divise ' + T(n) + ' par 60 : le quotient est ' + q.h + ', le reste est ' + q.m + '.', 'Donc ' + T(n) + ' min = ' + q.h + ' × 60 min + ' + q.m + ' min = ' + q.h + ' h ' + q.m + ' min.']; }),
    // secondes : il peut ne rester aucune minute, ou aucune seconde
    conversion(function (alea) { const c = alea.entier(1, 3); return { h: alea.entier(8, 20), m: c === 2 ? 0 : alea.entier(10, 50), s: c === 3 ? 0 : alea.entier(10, 50) }; }, function (q) { return T(secondes(q)) + ' s'; }, { formes: [['h', 'min', 's'], ['h', 'min'], ['h', 's']], valeur: secondes },
      function (q) { const n = secondes(q), m = 60 * q.h + q.m; return ['On cherche les minutes : ' + T(n) + ' s = ' + T(m) + ' × 60 s + ' + q.s + ' s = ' + T(m) + ' min ' + q.s + ' s.', 'Puis les heures : ' + T(m) + ' min = ' + q.h + ' × 60 min + ' + q.m + ' min = ' + q.h + ' h ' + q.m + ' min.', 'Donc ' + T(n) + ' s = ' + hm(n) + '.']; })
  ];

  const exo = {
    id: '4N6s1ex5',
    titre: 'Durées, horaires',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'deroulement', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Si un nombre est nul, écris 0 ou choisis une autre forme.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', soixante: 'Ta réponse est mal écrite : 60 min font 1 h, et 60 s font 1 min !' },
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
      zone.append(p('Rappel : 1 jour = 24 h ; 1 h = 60 min = 3 600 s ; 1 min = 60 s. Une heure ne compte pas 100 minutes : on ne calcule pas comme avec des nombres décimaux.'),
        p('Exemple 1 : de 11 h 48 min à 14 h 12 min.'), liste(['De 11 h 48 min à 13 h 48 min, il y a 2 h.', 'De 13 h 48 min à 14 h, il y a 12 min. De 14 h à 14 h 12 min, il y a 12 min.', 'La durée est 2 h 24 min.']),
        p('Pour trouver une heure d’arrivée, on ajoute la durée. Pour trouver une heure de départ, on l’enlève.'),
        p('Exemple 2 : convertir.'), liste(['3 h 07 min = 3 × 60 min + 7 min = 187 min.', '187 min = 3 × 60 min + 7 min = 3 h 07 min : on divise 187 par 60, le quotient est 3 et le reste est 7.', 'Pour des secondes, on cherche d’abord les minutes, puis les heures.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
