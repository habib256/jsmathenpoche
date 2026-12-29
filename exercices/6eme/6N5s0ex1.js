/*
 * 6N5s0ex1.js — « Combien ? »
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
      texte: function () { return ['En pressant 3 oranges, on obtient 15 cL de jus d’orange. Toutes les oranges donnent la même quantité de jus.', 'Combien de jus obtient-on en pressant 12 oranges ?', 'Réponse : {reponse} cL']; },
      reponses: function () { return { reponse: [60] }; },
      dire: function () { return ['Solution 1 : 12 oranges, c’est 4 fois plus que 3 oranges. On obtient 4 fois plus de jus : 4 × 15 = 60, donc 60 cL.', 'Solution 2 : avec 1 orange, on obtient 15 ÷ 3 = 5, donc 5 cL. Avec 12 oranges : 12 × 5 = 60, donc 60 cL.']; }
    },
    {
      tirer: function (alea) { const r = alea.un([5, 10, 20]); return { a: 3 * r, b: 2 * r }; },
      texte: function (q) { return ['Christine a payé ' + q.b + ' centimes pour ' + q.a + ' cm de ruban.', 'Combien paiera-t-elle pour ' + 3 * q.a + ' cm du même ruban ?', 'Réponse : {reponse} centimes']; },
      reponses: function (q) { return { reponse: [3 * q.b] }; },
      dire: function (q) {
        return ['Solution 1 : ' + 3 * q.a + ' = 3 × ' + q.a + '. Le ruban est 3 fois plus long, donc il coûte 3 fois plus cher : 3 × ' + q.b + ' = ' + 3 * q.b + '. Elle paiera ' + 3 * q.b + ' centimes.',
          'Solution 2 : ' + q.a + ' + ' + q.a + ' + ' + q.a + ' = ' + 3 * q.a + ', donc le prix en centimes est ' + q.b + ' + ' + q.b + ' + ' + q.b + ' = ' + 3 * q.b + '.'];
      }
    },
    { // b heures à k km/h
      tirer: function (alea) { return { b: alea.entier(3, 6), k: alea.entier(3, 5) }; },
      texte: function (q) { return ['Un randonneur marche toujours à la même vitesse. Il parcourt ' + q.b * q.k + ' km en ' + q.b + ' heures.', 'Quelle distance avait-il parcourue au bout de ' + (q.b - 1) + ' heures ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [(q.b - 1) * q.k] }; },
      dire: function (q) { return 'En 1 heure, il parcourt ' + q.b + ' fois moins de kilomètres : ' + q.b * q.k + ' ÷ ' + q.b + ' = ' + q.k + ', donc ' + q.k + ' km. En ' + (q.b - 1) + ' heures, il parcourt ' + (q.b - 1) + ' fois plus : ' + (q.b - 1) + ' × ' + q.k + ' = ' + (q.b - 1) * q.k + ', donc ' + (q.b - 1) * q.k + ' km.'; }
    },
    {
      tirer: function (alea) { const a = alea.entier(2, 3); return { a: a, b: a === 2 ? alea.un([8, 10]) : alea.un([6, 8]) }; },
      texte: function (q) { return [q.a + ' ouvriers mettent ' + q.b + ' heures pour monter une cuisine. Tous les ouvriers travaillent au même rythme.', 'Combien de temps mettront ' + 2 * q.a + ' ouvriers pour monter la même cuisine ?', 'Réponse : {reponse} heures']; },
      reponses: function (q) { return { reponse: [q.b / 2] }; },
      dire: function (q) { return 'Attention, plus il y a d’ouvriers, moins le travail dure longtemps ! ' + 2 * q.a + ' = 2 × ' + q.a + ' : avec 2 fois plus d’ouvriers, il faut 2 fois moins de temps. ' + q.b + ' ÷ 2 = ' + q.b / 2 + '. Ils mettront ' + q.b / 2 + ' heures.'; }
    },
    {
      tirer: function (alea) { return { n: alea.entier(2, 5), k: alea.entier(5, 7) }; },
      texte: function (q) { return ['Une voiture a consommé ' + q.n * q.k + ' L d’essence pour parcourir ' + 100 * q.n + ' km. Sa consommation est régulière.', 'Quelle quantité d’essence consomme-t-elle pour 100 km ?', 'Réponse : {reponse} L']; },
      reponses: function (q) { return { reponse: [q.k] }; },
      dire: function (q) { return 100 * q.n + ' = ' + q.n + ' × 100. Pour 100 km, la voiture consomme ' + q.n + ' fois moins : ' + q.n * q.k + ' ÷ ' + q.n + ' = ' + q.k + '. Elle consomme ' + q.k + ' L.'; }
    }
  ];

  const exo = {
    id: '6N5s0ex1',
    titre: 'Combien ?',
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
      zone.append(p('Exemple : 2 cahiers identiques coûtent 6 €. Combien coûtent 10 cahiers ?'),
        p('Première façon : comparer les nombres de cahiers.'), liste(['10 cahiers, c’est 5 fois plus que 2 cahiers.', 'Le prix est donc 5 fois plus grand : 5 × 6 = 30, donc 30 €.']),
        p('Deuxième façon : chercher d’abord pour un seul.'), liste(['1 cahier coûte 6 ÷ 2 = 3, donc 3 €.', '10 cahiers coûtent 10 × 3 = 30, donc 30 €.']),
        p('Avant de calculer, demande-toi toujours : si la première quantité augmente, l’autre augmente-t-elle, ou diminue-t-elle ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
