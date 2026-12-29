/*
 * 5N5s2ex1.js — « Compléter un tableau (coefficient) »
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
  const PREMIERS = [3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41];
  const deux = function (alea) { return jusqua(function () { return { k: alea.entier(2, 10), u: alea.un(PREMIERS), v: alea.un(PREMIERS) }; }, function (q) { return q.u !== q.v && q.k * q.u < 100 && q.k * q.v < 100; }); };

  const PROBLEMES = [
    { tirer: function (alea) { return { k: alea.entier(2, 9), n: alea.entier(2, 10) }; },
      enonce: function (q) { return ['Dans un magasin, un article coûte ' + q.k + ' €.', 'Combien coûtent ' + q.n + ' articles ?']; },
      lignes: ['Nombre d’articles', 'Prix (€)'], colonnes: function (q) { return [[1, q.k], [q.n, q.n * q.k]]; }, cherche: ['b2'], unites: ['€'],
      coef: function (q) { return ['On passe du nombre d’articles au prix en multipliant par', q.k]; },
      dire: function (q) { return 'On passe du nombre d’articles au prix en multipliant par ' + q.k + ' : ' + q.n + ' × ' + q.k + ' = ' + q.n * q.k + ' €.'; } },
    { tirer: function (alea) { return jusqua(function () { return { u: alea.entier(2, 9), v: alea.entier(2, 9), k: alea.entier(2, 10) }; }, function (q) { return q.u !== q.v; }); },
      enonce: function (q) { return ['Une machine fabrique ' + q.u + ' pièces en ' + q.u * q.k + ' min. Elle travaille toujours à la même vitesse.', 'En combien de temps fabrique-t-elle ' + q.v + ' pièces ?']; },
      lignes: ['Nombre de pièces', 'Durée (min)'], colonnes: function (q) { return [[q.u, q.u * q.k], [q.v, q.v * q.k]]; }, cherche: ['b2'], unites: ['min'],
      coef: function (q) { return ['On passe du nombre de pièces à la durée en multipliant par', q.k]; },
      dire: function (q) { return ['Coefficient : ' + q.u * q.k + ' ÷ ' + q.u + ' = ' + q.k + '. On passe du nombre de pièces à la durée en multipliant par ' + q.k + '.', 'Donc : ' + q.v + ' × ' + q.k + ' = ' + q.v * q.k + ' min.']; } },
    { tirer: function (alea) { return { k: alea.entier(2, 10), n: alea.entier(2, 10) }; },
      enonce: function (q) { return ['On peut mettre ' + q.k + ' pièces dans une boîte.', 'Combien de pièces peut-on mettre dans ' + q.n + ' boîtes ?']; },
      lignes: ['Nombre de pièces', 'Nombre de boîtes'], colonnes: function (q) { return [[q.k, 1], [q.n * q.k, q.n]]; }, cherche: ['a2'], unites: ['pièces'],
      coef: function (q) { return ['On passe du nombre de boîtes au nombre de pièces en multipliant par', q.k]; },
      dire: function (q) { return 'On passe du nombre de boîtes au nombre de pièces en multipliant par ' + q.k + ' : ' + q.n + ' × ' + q.k + ' = ' + q.n * q.k + ' pièces.'; } },
    { tirer: deux,
      enonce: function (q) { return ['Dans un magasin, ' + q.u * q.k + ' objets identiques coûtent ' + q.u + ' €. Le prix est proportionnel au nombre d’objets.', 'Combien coûtent ' + q.v * q.k + ' objets ?']; },
      lignes: ['Nombre d’objets', 'Prix (€)'], colonnes: function (q) { return [[q.u * q.k, q.u], [q.v * q.k, q.v]]; }, cherche: ['b2'], unites: ['€'],
      coef: function (q) { return ['On passe du nombre d’objets au prix en divisant par', q.k]; },
      dire: function (q) { return [q.u * q.k + ' ÷ ' + q.u + ' = ' + q.k + ' : on a ' + q.k + ' objets pour 1 €. On passe du nombre d’objets au prix en divisant par ' + q.k + '.', 'Donc : ' + q.v * q.k + ' ÷ ' + q.k + ' = ' + q.v + ' €.']; } },
    { tirer: deux,
      enonce: function (q) { return ['Une machine est louée ' + q.u * q.k + ' € pour ' + q.u + ' h. Le prix est proportionnel à la durée.', 'Pendant combien d’heures peut-on louer cette machine avec ' + q.v * q.k + ' € ?']; },
      lignes: ['Durée (h)', 'Prix (€)'], colonnes: function (q) { return [[q.u, q.u * q.k], [q.v, q.v * q.k]]; }, cherche: ['a2'], unites: ['h'],
      coef: function (q) { return ['On passe du prix à la durée en divisant par', q.k]; },
      dire: function (q) { return ['Prix d’une heure : ' + q.u * q.k + ' ÷ ' + q.u + ' = ' + q.k + ', donc ' + q.k + ' €. On passe du prix à la durée en divisant par ' + q.k + '.', 'Donc : ' + q.v * q.k + ' ÷ ' + q.k + ' = ' + q.v + ' h.']; } }
  ];

  const exo = {
    id: '5N5s2ex1',
    titre: 'Compléter un tableau (coefficient)',
    questions: 5,
    essais: 2,
    note: 'dernier', // comme dans l'original : le tableau prépare le calcul, la réponse seule est notée
    modules: ['deroulement', 'champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N5tableau'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign({ rang: numero - 1 }, PROBLEMES[numero - 1].tirer(alea)); },
    consigne: function (q) { return PROBLEMES[q.rang].enonce(q).map(function (t) { return MEP.problemes6N5.p(t); }); },
    temps: function (q) { return MEP.tableauEnonce.temps(PROBLEMES[q.rang], q); },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); };
      MEP.tableauEnonce.exemple(zone, ['Exemple. Une personne achète 12 kg de légumes pour 5 €. Quelle masse peut-elle acheter avec 9 € ?', 'On range d’abord les nombres de l’énoncé dans le tableau.'], [['Masse (kg)', 12, '?'], ['Prix (€)', 5, 9]]);
      zone.append(p('La première colonne est complète. Elle donne le coefficient de proportionnalité : 12 ÷ 5 = 2,4. On passe du prix à la masse en multipliant par 2,4.'), p('9 × 2,4 = 21,6. Avec 9 €, on peut acheter 21,6 kg.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
