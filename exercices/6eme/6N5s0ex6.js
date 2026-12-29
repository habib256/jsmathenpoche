/*
 * 6N5s0ex6.js — « Par heure, par jour, par semaine »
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

  const PROBLEMES = [
    {
      texte: function () { return ['Dans un gîte, on paie 20 € par personne et par jour.', 'Combien vont payer 8 personnes pour 15 jours ?', 'Réponse : {reponse} €']; },
      reponses: function () { return { reponse: [2400, 'Ta réponse', 'prix'] }; },
      dire: function () { return ['Solution 1 : pour 15 jours, une personne paie 15 × 20 = 300, donc 300 €. 8 personnes paient 8 fois plus : 8 × 300 = 2 400, donc 2 400 €.', 'Solution 2 : pour 1 jour, 8 personnes paient 8 × 20 = 160, donc 160 €. Pour 15 jours, elles paient 15 × 160 = 2 400, donc 2 400 €.']; }
    },
    { // a litres par jour et par arbre, 12/a jours, k arbres
      tirer: function (alea) { return { a: alea.entier(2, 4), k: alea.entier(4, 6) }; },
      texte: function (q) { return ['M. Durand arrose chaque jour les arbres de son jardin. Il faut ' + q.a + ' L d’eau par arbre et par jour. En ' + 12 / q.a + ' jours, il a utilisé ' + 12 * q.k + ' L d’eau.', 'Combien d’arbres y a-t-il dans son jardin ?', 'Réponse : {reponse} arbres']; },
      reponses: function (q) { return { reponse: [q.k] }; },
      dire: function (q) {
        const b = 12 / q.a;
        return ['Solution 1 : en 1 jour, il utilise ' + 12 * q.k + ' ÷ ' + b + ' = ' + q.k * q.a + ', donc ' + q.k * q.a + ' L. Il faut ' + q.a + ' L par arbre : ' + q.k * q.a + ' ÷ ' + q.a + ' = ' + q.k + '. Il a ' + q.k + ' arbres.', 'Solution 2 : en ' + b + ' jours, un arbre reçoit ' + b + ' × ' + q.a + ' = 12, donc 12 L. ' + 12 * q.k + ' ÷ 12 = ' + q.k + '. Il a ' + q.k + ' arbres.'];
      }
    },
    { // a € la première semaine, 50 € de moins les suivantes ; c personnes, d semaines
      tirer: function (alea) { return { a: 10 * alea.entier(20, 30), c: alea.entier(2, 4), d: alea.entier(3, 5) }; },
      texte: function (q) { return ['Un camping propose des séjours. La première semaine coûte ' + q.a + ' € par personne. Chaque semaine suivante coûte ' + (q.a - 50) + ' € par personne.', 'Quel est le prix d’un séjour de ' + q.d + ' semaines pour ' + q.c + ' personnes ?', 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [q.c * (q.a + (q.a - 50) * (q.d - 1)), 'Ta réponse', 'prix'] }; },
      dire: function (q) {
        const b = q.a - 50, s = b * (q.d - 1), t = q.a + s;
        return ['Pour une personne : la première semaine coûte ' + q.a + ' €. Les ' + (q.d - 1) + ' semaines suivantes coûtent ' + (q.d - 1) + ' × ' + b + ' = ' + T(s) + ', donc ' + T(s) + ' €. En tout : ' + q.a + ' + ' + T(s) + ' = ' + T(t) + ', donc ' + T(t) + ' €.',
          'Pour ' + q.c + ' personnes : ' + q.c + ' × ' + T(t) + ' = ' + T(q.c * t) + ', donc ' + T(q.c * t) + ' €.'];
      }
    },
    { // a personnes, b heures, k kg par personne et par heure
      tirer: function (alea) { return { a: alea.un([2, 4, 5, 10]), b: alea.entier(2, 5), k: 10 * alea.entier(5, 8) }; },
      texte: function (q) { return ['Pendant les vendanges, ' + q.a + ' personnes ont récolté ' + T(q.a * q.b * q.k) + ' kg de raisin en ' + q.b + ' heures. Elles travaillent toutes au même rythme.', 'Quelle masse de raisin une personne récolte-t-elle en une heure ?', 'Réponse : {reponse} kg']; },
      reponses: function (q) { return { reponse: [q.k] }; },
      dire: function (q) {
        const t = T(q.a * q.b * q.k);
        return ['Solution 1 : en 1 heure, les ' + q.a + ' personnes récoltent ' + t + ' ÷ ' + q.b + ' = ' + q.a * q.k + ', donc ' + q.a * q.k + ' kg. Une personne récolte ' + q.a * q.k + ' ÷ ' + q.a + ' = ' + q.k + ', donc ' + q.k + ' kg.', 'Solution 2 : ' + q.a + ' × ' + q.b + ' = ' + q.a * q.b + '. Une personne en une heure récolte ' + q.a * q.b + ' fois moins : ' + t + ' ÷ ' + q.a * q.b + ' = ' + q.k + ', donc ' + q.k + ' kg.'];
      }
    },
    { // c pompes de a litres par heure, k heures
      tirer: function (alea) { return { a: 100 * alea.entier(2, 10), c: alea.entier(2, 5), k: alea.entier(4, 10) }; },
      texte: function (q) { return ['Une cave est inondée. Il y a ' + T(q.k * q.a * q.c) + ' L d’eau à enlever. On utilise ' + q.c + ' pompes. Chaque pompe enlève ' + T(q.a) + ' L d’eau par heure.', 'Combien d’heures faut-il pour vider la cave ?', 'Réponse : {reponse} heures']; },
      reponses: function (q) { return { reponse: [q.k] }; },
      dire: function (q) {
        const t = T(q.k * q.a * q.c);
        return ['Solution 1 : chaque pompe doit enlever ' + t + ' ÷ ' + q.c + ' = ' + T(q.k * q.a) + ', donc ' + T(q.k * q.a) + ' L. Il lui faut ' + T(q.k * q.a) + ' ÷ ' + T(q.a) + ' = ' + q.k + ', donc ' + q.k + ' heures.', 'Solution 2 : en 1 heure, les ' + q.c + ' pompes enlèvent ' + q.c + ' × ' + T(q.a) + ' = ' + T(q.c * q.a) + ', donc ' + T(q.c * q.a) + ' L. ' + t + ' ÷ ' + T(q.c * q.a) + ' = ' + q.k + ', donc il faut ' + q.k + ' heures.'];
      }
    }
  ];

  const exo = {
    id: '6N5s0ex6',
    titre: 'Par heure, par jour, par semaine',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('« Par jour » veut dire « pour un jour ». « Par personne » veut dire « pour une personne ».'), p('Exemple : dans une école, on distribue 2 fruits par élève et par semaine. Combien de fruits faut-il pour 30 élèves pendant 5 semaines ?'),
        liste(['Pour 1 semaine, 30 élèves mangent 30 × 2 = 60 fruits.', 'Pour 5 semaines, il en faut 5 fois plus : 5 × 60 = 300 fruits.']),
        p('Quand on connaît le total, on divise. Exemple : 300 fruits en 5 semaines, c’est 300 ÷ 5 = 60 fruits par semaine. Pour 30 élèves, c’est 60 ÷ 30 = 2 fruits par élève et par semaine.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
