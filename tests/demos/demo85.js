/*
 * tests/demos/demo85.js — tableau dont l’élève ajoute les colonnes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMBRES = ['', 'une colonne', 'deux colonnes', 'trois colonnes', 'quatre colonnes', 'cinq colonnes'];
  const exo = {
    id: 'demo85',
    titre: 'Regrouper en classes',
    questions: 5,
    essais: 2,
    modules: ['fonctions-et-donnees'],
    remarques: { vide: 'Ton tableau n’a pas de colonne !', incomplet: 'Il reste des cases à remplir !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      manque: function (q, r) { const n = exo.comparer(q, r).ecart; return 'Il manque ' + NOMBRES[n] + ' !'; }, trop: function (q, r) { const n = exo.comparer(q, r).ecart; return 'Il y a ' + NOMBRES[n] + ' en trop !'; },
      ordre: 'Range les classes de la plus petite à la plus grande !', bornes: 'Les bornes des classes sont à revoir !', effectifs: 'Compte à nouveau les effectifs !'
    },
    tirer: function (numero, alea) {
      const n = numero === 5 ? 5 : alea.entier(3, 4), pas = alea.un([10, 20, 50]), valeurs = [], classes = [];
      for (let i = 0; i < n; i++) { const e = alea.entier(2, 5); classes.push([String(i * pas), String((i + 1) * pas), String(e)]); for (let k = 0; k < e; k++) valeurs.push(i * pas + alea.entier(0, pas - 1)); }
      return { pas: pas, classes: classes, valeurs: alea.melange(valeurs) };
    },
    comparer: function (q, r) { return MEP.comparerColonnes(r.colonnes, q.classes); },
    verifier: function (q, r) { return exo.comparer(q, r).code; },
    fautes: function (q, r) { return exo.comparer(q, r).fautes; },
    solution: function (q) { return { colonnes: q.classes.map(function (c) { return c.join('|'); }).join(' ; ') }; },
    explication: function (q) { return 'La première classe va de 0 à ' + q.pas + ' : 0 est compris, ' + q.pas + ' ne l’est pas.'; },
    consigne: function (q, champ) { return ['Montants en euros : ' + q.valeurs.join(' ; ') + '. Regroupe-les en classes de ' + q.pas + ' en ' + q.pas + ', à partir de 0.', champ('colonnes')]; },
    saisie: { type: 'fonctions-et-donnees:colonnes', lignes: [['Montant x (en €)', '{a} ≤ x < {b}'], ['Effectif', '{n}']], max: 5 },
    exemples: function (q) {
      const l = q.classes, e = function (t) { return { colonnes: t.map(function (c) { return c.join('|'); }).join(' ; ') }; }, change = function (j, v) { return e([l[0].map(function (x, i) { return i === j ? v : x; })].concat(l.slice(1))); };
      return [[e(l.slice(1)), 'manque'], [change(1, '7'), 'bornes'], [change(2, '9'), 'effectifs'], [change(2, '…'), 'incomplet'], [change(2, '05'), 'zeros'], [e([l[1], l[0]].concat(l.slice(2))), 'ordre']].concat(l.length < 5 ? [[e(l.concat([['300', '400', '1']])), 'trop']] : []);
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Pour 3, 8, 12 et 15, en classes de 5 en 5 : 3 est entre 0 et 5 ; 8 entre 5 et 10 ; 12 entre 10 et 15 ; 15 entre 15 et 20.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
