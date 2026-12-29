/*
 * 5N5s2ex2.js — « Compléter un tableau (sans coefficient) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const jusqua = function (f, si) { for (;;) { const q = f(); if (si(q)) return q; } };
  const T = function (n) { return MEP.nb(n).texte(); };
  const d = function (n) { return MEP.decimal(n, 1); }; // n dixièmes
  const tirer = function (alea) { return jusqua(function () { return { u: alea.un([3, 6, 9]), v: alea.un([7, 11, 13]), i: alea.entier(2, 10), j: alea.un([2, 3, 5, 10]) }; }, function (q) { return q.i !== q.j; }); };

  const PROBLEMES = [
    { tirer: tirer, enonce: function (q) { return ['Un coureur fait ' + q.u + ' tours de piste en ' + q.v + ' min. Il court à allure régulière.', '1. Combien de tours fait-il en ' + q.v * q.j + ' min ?', '2. Combien de temps lui faut-il pour faire ' + q.u * q.i + ' tours ?']; },
      lignes: ['Nombre de tours', 'Durée (min)'], colonnes: function (q) { return [[q.u, q.v], [q.u * q.j, q.v * q.j], [q.u * q.i, q.v * q.i]]; }, cherche: ['a2', 'b3'], unites: ['tours', 'min'],
      dire: function (q) { return ['1. ' + q.v * q.j + ' = ' + q.v + ' × ' + q.j + ' : la durée est multipliée par ' + q.j + ', le nombre de tours aussi. ' + q.u + ' × ' + q.j + ' = ' + q.u * q.j + ' tours.', '2. ' + q.u * q.i + ' = ' + q.u + ' × ' + q.i + ' : le nombre de tours est multiplié par ' + q.i + ', la durée aussi. ' + q.v + ' × ' + q.i + ' = ' + q.v * q.i + ' min.']; } },
    { tirer: function (alea) { const q = tirer(alea); if (q.i === 2) q.i = 3; return q; }, // avec 2, la seconde question redonnerait l'énoncé
      enonce: function (q) { return ['Un client paie ' + 2 * q.v + ' € pour ' + 2 * q.u + ' articles identiques. Le prix est proportionnel au nombre d’articles.', '1. Combien d’articles aurait-il achetés avec ' + q.v + ' € ?', '2. Combien auraient coûté ' + q.i * q.u + ' articles ?']; },
      lignes: ['Prix (€)', 'Nombre d’articles'], colonnes: function (q) { return [[2 * q.v, 2 * q.u], [q.v, q.u], [q.i * q.v, q.i * q.u]]; }, cherche: ['b2', 'a3'], unites: ['articles', '€'],
      dire: function (q) { return ['1. ' + q.v + ' = ' + 2 * q.v + ' ÷ 2 : le prix est divisé par 2, le nombre d’articles aussi. ' + 2 * q.u + ' ÷ 2 = ' + q.u + ' articles.', '2. ' + q.i * q.u + ' = ' + q.u + ' × ' + q.i + ', et ' + q.u + ' articles coûtent ' + q.v + ' €. ' + q.v + ' × ' + q.i + ' = ' + q.i * q.v + ' €.']; } },
    { tirer: tirer, enonce: function (q) { return ['Un sac de ' + q.j * q.u + ' billes identiques contient ' + q.j * q.v + ' g de billes.', '1. Combien de billes pèsent ' + q.i * q.v + ' g ?', '2. Quelle est la masse de ' + q.u + ' billes ?']; },
      lignes: ['Nombre de billes', 'Masse (g)'], colonnes: function (q) { return [[q.j * q.u, q.j * q.v], [q.i * q.u, q.i * q.v], [q.u, q.v]]; }, cherche: ['a2', 'b3'], unites: ['billes', 'g'],
      dire: function (q) { return ['On commence par la question 2. ' + q.u + ' = ' + q.j * q.u + ' ÷ ' + q.j + ' : le nombre de billes est divisé par ' + q.j + ', la masse aussi. ' + q.j * q.v + ' ÷ ' + q.j + ' = ' + q.v + ' g.', '1. ' + q.i * q.v + ' = ' + q.v + ' × ' + q.i + ' : la masse est multipliée par ' + q.i + ', le nombre de billes aussi. ' + q.u + ' × ' + q.i + ' = ' + q.i * q.u + ' billes.']; } },
    { tirer: tirer, enonce: function (q) { return ['Un client paie ' + q.v + ' € pour ' + T(d(q.u)) + ' kg d’un produit. Le prix est proportionnel à la masse.', '1. Quelle masse de ce produit aurait-il avec ' + 10 * q.v + ' € ?', '2. Combien coûtent ' + T(d(11 * q.u)) + ' kg de ce produit ?']; },
      lignes: ['Prix (€)', 'Masse (kg)'], colonnes: function (q) { return [[q.v, d(q.u)], [10 * q.v, q.u], [11 * q.v, d(11 * q.u)]]; }, cherche: ['b2', 'a3'], unites: ['kg', '€'],
      dire: function (q) { return ['1. Le prix est multiplié par 10, la masse aussi. ' + T(d(q.u)) + ' × 10 = ' + q.u + ' kg.', '2. ' + T(d(11 * q.u)) + ' = ' + T(d(q.u)) + ' + ' + q.u + '. On ajoute aussi les prix : ' + q.v + ' + ' + 10 * q.v + ' = ' + 11 * q.v + ' €.']; } },
    { tirer: tirer, enonce: function (q) { return ['Un robinet mal fermé laisse couler ' + q.u + ' cm³ d’eau en ' + q.v + ' h, toujours au même rythme.', '1. Quel volume d’eau a coulé au bout de ' + T(d(5 * q.v)) + ' h ?', '2. En combien de temps coule-t-il ' + T(d(15 * q.u)) + ' cm³ d’eau ?']; },
      lignes: ['Volume (cm³)', 'Durée (h)'], colonnes: function (q) { return [[q.u, q.v], [d(5 * q.u), d(5 * q.v)], [d(15 * q.u), d(15 * q.v)]]; }, cherche: ['a2', 'b3'], unites: ['cm³', 'h'],
      dire: function (q) { return ['1. ' + T(d(5 * q.v)) + ' = ' + q.v + ' ÷ 2 : la durée est divisée par 2, le volume aussi. ' + q.u + ' ÷ 2 = ' + T(d(5 * q.u)) + ' cm³.', '2. ' + T(d(15 * q.u)) + ' = ' + q.u + ' + ' + T(d(5 * q.u)) + '. On ajoute aussi les durées : ' + q.v + ' + ' + T(d(5 * q.v)) + ' = ' + T(d(15 * q.v)) + ' h.']; } }
  ];

  const exo = {
    id: '5N5s2ex2',
    titre: 'Compléter un tableau (sans coefficient)',
    questions: 5,
    essais: 2,
    note: 'dernier', // comme dans l'original : le tableau prépare le calcul, la réponse seule est notée
    modules: ['deroulement', 'champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N5tableau'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    tirer: function (numero, alea) { return Object.assign({ rang: numero - 1 }, PROBLEMES[numero - 1].tirer(alea)); },
    consigne: function (q) { return PROBLEMES[q.rang].enonce(q).map(function (t) { return MEP.problemes6N5.p(t); }); },
    temps: function (q) { return MEP.tableauEnonce.temps(PROBLEMES[q.rang], q); },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      MEP.tableauEnonce.exemple(zone, ['Exemple. Une personne achète 9 kg de légumes pour 11 €. Combien aurait-elle payé pour 18 kg ? Quelle masse aurait-elle avec 33 € ?', 'On range d’abord les nombres de l’énoncé dans le tableau.'], [['Masse (kg)', 9, 18, '?'], ['Prix (€)', 11, '?', 33]]);
      zone.append(p('On compare les nombres d’une même ligne. 18 = 9 × 2 : la masse est 2 fois plus grande, donc le prix aussi. 11 × 2 = 22 €.'), p('33 = 11 × 3 : le prix est 3 fois plus grand, donc la masse aussi. 9 × 3 = 27 kg.'));
      MEP.grandeurs.regles(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
