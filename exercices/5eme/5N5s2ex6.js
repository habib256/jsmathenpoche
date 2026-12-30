/*
 * 5N5s2ex6.js — « Problèmes »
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
  const PROBLEMES = (function () {
    const tirer = function (alea) { return jusqua(function () { return { u: alea.entier(2, 15), v: alea.entier(2, 15), k: alea.entier(2, 10) }; }, function (q) { return q.u !== q.v; }); };
    return [
      { tirer: tirer, enonce: function (q) { return ['Le volume d’un cube est de ' + q.k + ' cm³.', 'Quel est le volume total de ' + q.v + ' cubes identiques à celui-ci ?']; },
        lignes: ['Nombre de cubes', 'Volume (cm³)'], colonnes: function (q) { return [[1, q.k], [q.v, q.v * q.k]]; }, cherche: ['b2'], unites: ['cm³'],
        dire: function (q) { return 'On passe du nombre de cubes au volume en multipliant par ' + q.k + ' : ' + q.v + ' × ' + q.k + ' = ' + q.v * q.k + ' cm³.'; } },
      { tirer: tirer, enonce: function (q) { return ['Un jardinier achète des plants d’arbre à ' + q.u + ' € l’unité.', 'Combien coûtent ' + q.v + ' plants ?']; },
        lignes: ['Prix (€)', 'Nombre de plants'], colonnes: function (q) { return [[q.u, 1], [q.u * q.v, q.v]]; }, cherche: ['a2'], unites: ['€'],
        dire: function (q) { return 'On passe du nombre de plants au prix en multipliant par ' + q.u + ' : ' + q.v + ' × ' + q.u + ' = ' + q.u * q.v + ' €.'; } },
      { tirer: tirer, enonce: function (q) { return ['Dans un magasin, ' + q.u + ' articles identiques coûtent ' + q.k * q.u + ' €. Le prix est proportionnel au nombre d’articles.', 'Combien coûtent ' + q.v + ' articles ?']; },
        lignes: ['Nombre d’articles', 'Prix (€)'], colonnes: function (q) { return [[q.u, q.k * q.u], [q.v, q.k * q.v]]; }, cherche: ['b2'], unites: ['€'],
        dire: function (q) { return ['Coefficient : ' + q.k * q.u + ' ÷ ' + q.u + ' = ' + q.k + '. On passe du nombre d’articles au prix en multipliant par ' + q.k + '.', 'Donc : ' + q.v + ' × ' + q.k + ' = ' + q.k * q.v + ' €.']; } },
      { tirer: tirer, enonce: function (q) { return ['Une machine fabrique ' + q.u + ' pièces en ' + q.k * q.u + ' min. Elle travaille toujours à la même vitesse.', 'Combien de pièces fabrique-t-elle en ' + q.k * q.v + ' min ?']; },
        lignes: ['Nombre de pièces', 'Durée (min)'], colonnes: function (q) { return [[q.u, q.k * q.u], [q.v, q.k * q.v]]; }, cherche: ['a2'], unites: ['pièces'],
        dire: function (q) { return [q.k * q.u + ' ÷ ' + q.u + ' = ' + q.k + ' : il faut ' + q.k + ' min par pièce. On passe de la durée au nombre de pièces en divisant par ' + q.k + '.', 'Donc : ' + q.k * q.v + ' ÷ ' + q.k + ' = ' + q.v + ' pièces.']; } },
      { tirer: function (alea) { return Object.assign(tirer(alea), { k: alea.un([3, 6, 7, 9, 11, 12, 13, 15, 17, 18, 19]) }); },
        enonce: function (q) { return ['Un lot de ' + q.u * q.k + ' graines pèse ' + q.u + ' g. La masse est proportionnelle au nombre de graines.', 'Combien pèsent ' + q.v * q.k + ' graines ?']; },
        lignes: ['Nombre de graines', 'Masse (g)'], colonnes: function (q) { return [[q.u * q.k, q.u], [q.v * q.k, q.v]]; }, cherche: ['b2'], unites: ['g'],
        dire: function (q) { return [q.u * q.k + ' ÷ ' + q.u + ' = ' + q.k + ' : il faut ' + q.k + ' graines pour 1 g. On passe du nombre de graines à la masse en divisant par ' + q.k + '.', 'Donc : ' + q.v * q.k + ' ÷ ' + q.k + ' = ' + q.v + ' g.']; } }
    ];
  })();

  const exo = {
    id: '5N5s2ex6',
    titre: 'Problèmes',
    questions: 5,
    essais: 2,
    note: 'dernier', // comme dans l'original : le tableau prépare le calcul, la réponse seule est notée
    modules: ['deroulement', 'champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N5tableau'],
    outils: ['calculatrice'],
    outilsPour: function (q, rang) { return rang ? ['calculatrice'] : []; }, // pour le calcul, pas pour remplir le tableau, comme dans l’original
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
